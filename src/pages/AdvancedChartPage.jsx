
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createChart,
  CandlestickSeries,
  LineSeries,
  HistogramSeries,
} from "lightweight-charts";
import {
  ArrowLeft,
  Activity,
  CandlestickChart,
  LineChart,
  RefreshCw,
  Settings2,
  X,
  MousePointer2,
  TrendingUp,
  MoveHorizontal,
  Trash2,
  Undo2,
  Crosshair,
  Download,
  Camera,
  Target,
  ShieldAlert,
  Plus,
} from "lucide-react";
import { supabase } from "../lib/supabase.js";

const COINS = {
  BTC: { id: "bitcoin", name: "Bitcoin" },
  ETH: { id: "ethereum", name: "Ethereum" },
  SOL: { id: "solana", name: "Solana" },
};

const RANGES = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "3M": 90,
  "6M": 180,
  "1Y": 365,
};

const INDICATORS = [
  { id: "sma20", label: "SMA 20", color: "#38BDF8", period: 20, type: "SMA" },
  { id: "sma50", label: "SMA 50", color: "#FACC15", period: 50, type: "SMA" },
  { id: "ema20", label: "EMA 20", color: "#39FF14", period: 20, type: "EMA" },
  { id: "ema50", label: "EMA 50", color: "#C084FC", period: 50, type: "EMA" },
];

const DRAWING_TOOLS = [
  { id: "none", label: "Cursor", icon: MousePointer2 },
  { id: "horizontal", label: "Horizontal", icon: MoveHorizontal },
  { id: "trendline", label: "Trendline", icon: TrendingUp },
  { id: "fibonacci", label: "Fibonacci", icon: Crosshair },
];

function formatPrice(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 6,
  }).format(value);
}

function calculateSMA(candles, period) {
  if (!Array.isArray(candles) || candles.length < period) return [];

  const result = [];

  for (let i = period - 1; i < candles.length; i++) {
    const values = candles.slice(i - period + 1, i + 1);
    const average =
      values.reduce((sum, candle) => sum + candle.close, 0) / period;

    result.push({ time: candles[i].time, value: average });
  }

  return result;
}

function calculateEMA(candles, period) {
  if (!Array.isArray(candles) || candles.length < period) return [];

  const result = [];
  const multiplier = 2 / (period + 1);

  let ema =
    candles.slice(0, period).reduce((sum, candle) => sum + candle.close, 0) /
    period;

  result.push({ time: candles[period - 1].time, value: ema });

  for (let i = period; i < candles.length; i++) {
    ema = candles[i].close * multiplier + ema * (1 - multiplier);
    result.push({ time: candles[i].time, value: ema });
  }

  return result;
}

function calculateRSI(candles, period = 14) {
  if (!Array.isArray(candles) || candles.length <= period) return [];

  const result = [];
  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const change = candles[i].close - candles[i - 1].close;
    if (change > 0) gains += change;
    else losses += Math.abs(change);
  }

  let averageGain = gains / period;
  let averageLoss = losses / period;

  function getRSI(gain, loss) {
    if (loss === 0) return gain === 0 ? 50 : 100;
    const rs = gain / loss;
    return 100 - 100 / (1 + rs);
  }

  result.push({
    time: candles[period].time,
    value: getRSI(averageGain, averageLoss),
  });

  for (let i = period + 1; i < candles.length; i++) {
    const change = candles[i].close - candles[i - 1].close;
    const gain = Math.max(change, 0);
    const loss = Math.max(-change, 0);

    averageGain = (averageGain * (period - 1) + gain) / period;
    averageLoss = (averageLoss * (period - 1) + loss) / period;

    result.push({
      time: candles[i].time,
      value: getRSI(averageGain, averageLoss),
    });
  }

  return result;
}

function calculateMACD(candles, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  if (!Array.isArray(candles) || candles.length < slowPeriod + signalPeriod) {
    return { macd: [], signal: [], histogram: [] };
  }

  const fastEMA = calculateEMA(candles, fastPeriod);
  const slowEMA = calculateEMA(candles, slowPeriod);
  const fastMap = new Map(fastEMA.map((item) => [item.time, item.value]));

  const macdValues = slowEMA
    .filter((item) => fastMap.has(item.time))
    .map((item) => ({
      time: item.time,
      value: fastMap.get(item.time) - item.value,
    }));

  if (macdValues.length < signalPeriod) {
    return { macd: [], signal: [], histogram: [] };
  }

  const multiplier = 2 / (signalPeriod + 1);
  const signal = [];

  let signalValue =
    macdValues.slice(0, signalPeriod).reduce((sum, item) => sum + item.value, 0) /
    signalPeriod;

  signal.push({
    time: macdValues[signalPeriod - 1].time,
    value: signalValue,
  });

  for (let i = signalPeriod; i < macdValues.length; i++) {
    signalValue =
      macdValues[i].value * multiplier + signalValue * (1 - multiplier);

    signal.push({ time: macdValues[i].time, value: signalValue });
  }

  const signalMap = new Map(signal.map((item) => [item.time, item.value]));

  const histogram = macdValues
    .filter((item) => signalMap.has(item.time))
    .map((item) => {
      const value = item.value - signalMap.get(item.time);
      return {
        time: item.time,
        value,
        color: value >= 0 ? "#16C784" : "#EA3943",
      };
    });

  return {
    macd: macdValues.filter((item) => signalMap.has(item.time)),
    signal,
    histogram,
  };
}

function calculateBollinger(candles, period = 20, multiplier = 2) {
  if (!Array.isArray(candles) || candles.length < period) {
    return { upper: [], middle: [], lower: [] };
  }

  const upper = [];
  const middle = [];
  const lower = [];

  for (let i = period - 1; i < candles.length; i++) {
    const values = candles
      .slice(i - period + 1, i + 1)
      .map((candle) => candle.close);

    const average = values.reduce((sum, value) => sum + value, 0) / period;

    const variance =
      values.reduce((sum, value) => sum + Math.pow(value - average, 2), 0) /
      period;

    const deviation = Math.sqrt(variance);

    middle.push({ time: candles[i].time, value: average });
    upper.push({ time: candles[i].time, value: average + multiplier * deviation });
    lower.push({ time: candles[i].time, value: average - multiplier * deviation });
  }

  return { upper, middle, lower };
}

function TradePlanner({
  symbol,
  side,
  setSide,
  entry,
  setEntry,
  stopLoss,
  setStopLoss,
  takeProfit,
  setTakeProfit,
  onReset,
}) {
  const entryValue = Number(entry);
  const stopValue = Number(stopLoss);
  const targetValue = Number(takeProfit);

  const valid =
    entry !== "" &&
    stopLoss !== "" &&
    takeProfit !== "" &&
    Number.isFinite(entryValue) &&
    Number.isFinite(stopValue) &&
    Number.isFinite(targetValue) &&
    entryValue > 0 &&
    stopValue > 0 &&
    targetValue > 0 &&
    (side === "long"
      ? stopValue < entryValue && targetValue > entryValue
      : stopValue > entryValue && targetValue < entryValue);

  const risk = valid ? Math.abs(entryValue - stopValue) : 0;
  const reward = valid ? Math.abs(targetValue - entryValue) : 0;
  const ratio = valid && risk > 0 ? reward / risk : 0;

  const fields = [
    {
      label: "ENTRY PRICE",
      value: entry,
      setter: setEntry,
      color: "text-[#38BDF8]",
    },
    {
      label: "STOP LOSS",
      value: stopLoss,
      setter: setStopLoss,
      color: "text-red-400",
    },
    {
      label: "TAKE PROFIT",
      value: takeProfit,
      setter: setTakeProfit,
      color: "text-[#39FF14]",
    },
  ];

  return (
    <section className="shrink-0 border-b border-[#15304F] bg-[#071326] px-3 py-3 sm:px-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target size={17} className="text-[#00B8FF]" />
          <h2 className="text-sm font-extrabold">Trade Planner</h2>
          <span className="rounded-md border border-[#1B4970] px-2 py-1 text-[9px] font-bold text-[#00B8FF]">
            {symbol}/USD
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="text-[10px] font-bold text-slate-400 hover:text-white"
        >
          Reset levels
        </button>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setSide("long")}
          aria-pressed={side === "long"}
          className={`min-h-10 rounded-xl border text-xs font-extrabold ${
            side === "long"
              ? "border-[#16C784]/60 bg-[#16C784]/15 text-[#16C784]"
              : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
          }`}
        >
          BUY / LONG
        </button>

        <button
          type="button"
          onClick={() => setSide("short")}
          aria-pressed={side === "short"}
          className={`min-h-10 rounded-xl border text-xs font-extrabold ${
            side === "short"
              ? "border-red-500/60 bg-red-500/15 text-red-400"
              : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
          }`}
        >
          SELL / SHORT
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {fields.map((field) => (
          <label key={field.label} className="min-w-0">
            <span className={`mb-1 block text-[9px] font-extrabold ${field.color}`}>
              {field.label}
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={field.value}
              onChange={(event) => field.setter(event.target.value)}
              placeholder="0.00"
              className="min-h-11 w-full min-w-0 rounded-lg border border-[#1B3859] bg-[#030914] px-2 text-xs font-bold text-white outline-none focus:border-[#00B8FF]"
            />
          </label>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-[#1B3859] bg-[#030914] p-3">
        <div>
          <p className="text-[9px] text-slate-500">RISK</p>
          <p className="mt-1 text-xs font-extrabold text-red-400">
            {valid ? formatPrice(risk) : "—"}
          </p>
        </div>
        <div>
          <p className="text-[9px] text-slate-500">REWARD</p>
          <p className="mt-1 text-xs font-extrabold text-[#39FF14]">
            {valid ? formatPrice(reward) : "—"}
          </p>
        </div>
        <div>
          <p className="text-[9px] text-slate-500">RISK / REWARD</p>
          <p className="mt-1 text-xs font-extrabold text-[#38BDF8]">
            {valid ? `1 : ${ratio.toFixed(2)}` : "—"}
          </p>
        </div>
      </div>

      {!valid && (entry || stopLoss || takeProfit) && (
        <p className="mt-2 text-[10px] text-amber-400">
          Valid {side === "long" ? "LONG: SL below Entry and TP above Entry" : "SHORT: SL above Entry and TP below Entry"} values enter karo.
        </p>
      )}

      <p className="mt-2 text-[9px] text-slate-500">
        Planning tool only. Isse koi real order execute nahi hota.
      </p>
    </section>
  );
}

function ChartCanvas({
  candles,
  chartType,
  enabledIndicators,
  height,
  drawingTool,
  drawings,
  tradePlan,
  onDrawingComplete,
  onChartReady,
}) {
  const containerRef = useRef(null);
  const pendingPointRef = useRef(null);

  const indicatorData = useMemo(() => {
    const result = {};

    for (const indicator of INDICATORS) {
      if (!enabledIndicators[indicator.id]) continue;

      result[indicator.id] =
        indicator.type === "SMA"
          ? calculateSMA(candles, indicator.period)
          : calculateEMA(candles, indicator.period);
    }

    if (enabledIndicators.bb) {
      result.bb = calculateBollinger(candles, 20, 2);
    }

    return result;
  }, [candles, enabledIndicators]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !candles.length) return undefined;

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { color: "#030914" },
        textColor: "#94A3B8",
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: "rgba(50, 80, 120, 0.13)" },
        horzLines: { color: "rgba(50, 80, 120, 0.13)" },
      },
      rightPriceScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
      },
      timeScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        vertLine: {
          color: "rgba(0, 184, 255, 0.5)",
          labelBackgroundColor: "#087BFF",
        },
        horzLine: {
          color: "rgba(0, 184, 255, 0.5)",
          labelBackgroundColor: "#087BFF",
        },
      },
    });

    let mainSeries;

    if (chartType === "Candles") {
      mainSeries = chart.addSeries(CandlestickSeries, {
        upColor: "#16C784",
        downColor: "#EA3943",
        borderUpColor: "#16C784",
        borderDownColor: "#EA3943",
        wickUpColor: "#16C784",
        wickDownColor: "#EA3943",
      });

      mainSeries.setData(candles);
    } else {
      mainSeries = chart.addSeries(LineSeries, {
        color: "#269BFF",
        lineWidth: 2,
        priceLineVisible: true,
      });

      mainSeries.setData(
        candles.map((candle) => ({
          time: candle.time,
          value: candle.close,
        }))
      );
    }

    for (const indicator of INDICATORS) {
      const data = indicatorData[indicator.id];
      if (!enabledIndicators[indicator.id] || !data?.length) continue;

      const series = chart.addSeries(LineSeries, {
        color: indicator.color,
        lineWidth: 2,
        priceLineVisible: false,
        lastValueVisible: true,
        crosshairMarkerVisible: false,
      });

      series.setData(data);
    }

    if (enabledIndicators.bb && indicatorData.bb?.upper?.length) {
      const upper = chart.addSeries(LineSeries, {
        color: "#F59E0B",
        lineWidth: 1,
        lineStyle: 2,
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      });

      const middle = chart.addSeries(LineSeries, {
        color: "#94A3B8",
        lineWidth: 1,
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      });

      const lower = chart.addSeries(LineSeries, {
        color: "#F59E0B",
        lineWidth: 1,
        lineStyle: 2,
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      });

      upper.setData(indicatorData.bb.upper);
      middle.setData(indicatorData.bb.middle);
      lower.setData(indicatorData.bb.lower);
    }

    for (const drawing of drawings) {
      if (drawing.type === "horizontal") {
        mainSeries.createPriceLine({
          price: drawing.price,
          color: "#39FF14",
          lineWidth: 2,
          lineStyle: 2,
          axisLabelVisible: true,
          title: "Horizontal",
        });
      }

      if (drawing.type === "trendline") {
        const trendSeries = chart.addSeries(LineSeries, {
          color: "#00B8FF",
          lineWidth: 2,
          priceLineVisible: false,
          lastValueVisible: false,
          crosshairMarkerVisible: true,
        });

        trendSeries.setData([
          { time: drawing.start.time, value: drawing.start.price },
          { time: drawing.end.time, value: drawing.end.price },
        ]);
      }

      if (drawing.type === "fibonacci") {
        const difference = drawing.end.price - drawing.start.price;
        const levels = [
          { ratio: 0, label: "Fib 0" },
          { ratio: 0.236, label: "Fib 23.6%" },
          { ratio: 0.382, label: "Fib 38.2%" },
          { ratio: 0.5, label: "Fib 50%" },
          { ratio: 0.618, label: "Fib 61.8%" },
          { ratio: 0.786, label: "Fib 78.6%" },
          { ratio: 1, label: "Fib 100%" },
        ];

        levels.forEach((level) => {
          mainSeries.createPriceLine({
            price: drawing.start.price + difference * level.ratio,
            color: level.ratio === 0.618 ? "#39FF14" : "#F59E0B",
            lineWidth: 1,
            lineStyle: 2,
            axisLabelVisible: true,
            title: level.label,
          });
        });
      }
    }

    // Trade planner price levels.
    if (tradePlan.valid) {
      mainSeries.createPriceLine({
        price: tradePlan.entry,
        color: "#38BDF8",
        lineWidth: 2,
        lineStyle: 0,
        axisLabelVisible: true,
        title: "ENTRY",
      });

      mainSeries.createPriceLine({
        price: tradePlan.stopLoss,
        color: "#EA3943",
        lineWidth: 2,
        lineStyle: 0,
        axisLabelVisible: true,
        title: "STOP LOSS",
      });

      mainSeries.createPriceLine({
        price: tradePlan.takeProfit,
        color: "#16C784",
        lineWidth: 2,
        lineStyle: 0,
        axisLabelVisible: true,
        title: "TAKE PROFIT",
      });
    }

    const handleChartClick = (param) => {
      if (drawingTool === "none" || !param.point || !param.time) return;

      const price = mainSeries.coordinateToPrice(param.point.y);
      if (price === null || !Number.isFinite(price)) return;

      const point = { time: param.time, price };

      if (drawingTool === "horizontal") {
        onDrawingComplete({ type: "horizontal", price });
        return;
      }

      if (drawingTool === "trendline" || drawingTool === "fibonacci") {
        if (!pendingPointRef.current) {
          pendingPointRef.current = point;
          return;
        }

        const start = pendingPointRef.current;
        pendingPointRef.current = null;

        onDrawingComplete({
          type: drawingTool,
          start,
          end: point,
        });
      }
    };

    chart.subscribeClick(handleChartClick);
    chart.timeScale().fitContent();
    onChartReady(chart);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const width = Math.floor(entries[0].contentRect.width);

      if (width > 0) chart.applyOptions({ width, height });
    });

    resizeObserver.observe(container);

    return () => {
      chart.unsubscribeClick(handleChartClick);
      resizeObserver.disconnect();
      onChartReady(null);
      chart.remove();
      pendingPointRef.current = null;
    };
  }, [
    candles,
    chartType,
    enabledIndicators,
    height,
    indicatorData,
    drawingTool,
    drawings,
    tradePlan,
    onDrawingComplete,
    onChartReady,
  ]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${drawingTool !== "none" ? "cursor-crosshair" : ""}`}
      style={{ height }}
    />
  );
}

function IndicatorPanel({ candles, type, height }) {
  const containerRef = useRef(null);

  const data = useMemo(() => {
    if (type === "RSI") return { rsi: calculateRSI(candles, 14) };
    return calculateMACD(candles, 12, 26, 9);
  }, [candles, type]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !candles.length) return undefined;

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { color: "#061226" },
        textColor: "#94A3B8",
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: "rgba(50, 80, 120, 0.10)" },
        horzLines: { color: "rgba(50, 80, 120, 0.10)" },
      },
      rightPriceScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
      },
      timeScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
        timeVisible: true,
        secondsVisible: false,
      },
    });

    if (type === "RSI" && data.rsi.length) {
      const series = chart.addSeries(LineSeries, {
        color: "#C084FC",
        lineWidth: 2,
        priceLineVisible: false,
        lastValueVisible: true,
      });

      series.setData(data.rsi);

      series.createPriceLine({
        price: 70,
        color: "#EA3943",
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: "70",
      });

      series.createPriceLine({
        price: 30,
        color: "#16C784",
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: "30",
      });
    }

    if (type === "MACD" && data.macd.length) {
      const histogram = chart.addSeries(HistogramSeries, {
        priceLineVisible: false,
        lastValueVisible: false,
        base: 0,
      });

      const macdLine = chart.addSeries(LineSeries, {
        color: "#269BFF",
        lineWidth: 2,
        priceLineVisible: false,
      });

      const signalLine = chart.addSeries(LineSeries, {
        color: "#F59E0B",
        lineWidth: 2,
        priceLineVisible: false,
      });

      histogram.setData(data.histogram);
      macdLine.setData(data.macd);
      signalLine.setData(data.signal);

      macdLine.createPriceLine({
        price: 0,
        color: "#64748B",
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: false,
        title: "Zero",
      });
    }

    chart.timeScale().fitContent();

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const width = Math.floor(entries[0].contentRect.width);
      if (width > 0) chart.applyOptions({ width, height });
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [candles, data, height, type]);

  return <div ref={containerRef} className="w-full" style={{ height }} />;
}

export default function AdvancedChartPage() {
  const navigate = useNavigate();
  const { symbol: routeSymbol } = useParams();

  const initialSymbol = String(routeSymbol || "BTC").toUpperCase();
  const safeSymbol = COINS[initialSymbol] ? initialSymbol : "BTC";

  const [symbol, setSymbol] = useState(safeSymbol);
  const [range, setRange] = useState("1D");
  const [chartType, setChartType] = useState("Candles");
  const [candles, setCandles] = useState([]);
  const [priceData, setPriceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [granularity, setGranularity] = useState("");
  const [indicatorsOpen, setIndicatorsOpen] = useState(false);
  const [drawingTool, setDrawingTool] = useState("none");
  const [drawings, setDrawings] = useState([]);

  const [tradeSide, setTradeSide] = useState("long");
  const [entry, setEntry] = useState("");
  const [stopLoss, setStopLoss] = useState("");
  const [takeProfit, setTakeProfit] = useState("");

  const [chartApi, setChartApi] = useState(null);
  const [screenshotBusy, setScreenshotBusy] = useState(false);
  const [screenshotMessage, setScreenshotMessage] = useState("");

  const [enabledIndicators, setEnabledIndicators] = useState({
    sma20: false,
    sma50: false,
    ema20: false,
    ema50: false,
    rsi: false,
    macd: false,
    bb: false,
  });

  const tradePlan = useMemo(() => {
    const entryValue = Number(entry);
    const stopValue = Number(stopLoss);
    const targetValue = Number(takeProfit);

    const valid =
      entry !== "" &&
      stopLoss !== "" &&
      takeProfit !== "" &&
      Number.isFinite(entryValue) &&
      Number.isFinite(stopValue) &&
      Number.isFinite(targetValue) &&
      entryValue > 0 &&
      stopValue > 0 &&
      targetValue > 0 &&
      (tradeSide === "long"
        ? stopValue < entryValue && targetValue > entryValue
        : stopValue > entryValue && targetValue < entryValue);

    return {
      valid,
      entry: entryValue,
      stopLoss: stopValue,
      takeProfit: targetValue,
    };
  }, [entry, stopLoss, takeProfit, tradeSide]);

  const fetchChart = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    else setLoading(true);

    setError("");
    setCandles([]);

    try {
      const functionName =
        `crypto-chart-data?symbol=${encodeURIComponent(symbol)}` +
        `&days=${encodeURIComponent(String(RANGES[range]))}`;

      const { data, error: functionError } = await supabase.functions.invoke(
        functionName,
        { method: "GET" }
      );

      if (functionError) throw functionError;

      if (!data?.success || !Array.isArray(data.data) || !data.data.length) {
        throw new Error(data?.error || "Chart data is unavailable.");
      }

      const validCandles = data.data
        .filter((item) =>
          Number.isFinite(item.time) &&
          Number.isFinite(item.open) &&
          Number.isFinite(item.high) &&
          Number.isFinite(item.low) &&
          Number.isFinite(item.close)
        )
        .map((item) => ({
          time: Math.floor(item.time),
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
        }))
        .sort((a, b) => a.time - b.time)
        .filter((item, index, array) =>
          index === 0 || item.time > array[index - 1].time
        );

      if (!validCandles.length) {
        throw new Error("No valid candles received.");
      }

      setCandles(validCandles);
      setGranularity(data.granularity || "Provider supplied");
    } catch (err) {
      console.error("Advanced chart error:", err);
      setError("Chart data load nahi hua. Refresh karke dobara try karo.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [symbol, range]);

  const fetchPrice = useCallback(async () => {
    try {
      const { data, error: functionError } = await supabase.functions.invoke(
        "crypto-market-data",
        { method: "GET" }
      );

      if (functionError) throw functionError;
      if (!data?.success || !Array.isArray(data.data)) return;

      const coin = data.data.find(
        (item) => String(item.symbol).toUpperCase() === symbol
      );

      if (coin) setPriceData(coin);
    } catch (err) {
      console.error("Price fetch error:", err);
    }
  }, [symbol]);

  useEffect(() => {
    fetchChart();
  }, [fetchChart]);

  useEffect(() => {
    fetchPrice();
  }, [fetchPrice]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") navigate("/markets");
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [navigate]);

  function changeSymbol(nextSymbol) {
    setSymbol(nextSymbol);
    setDrawings([]);
    setDrawingTool("none");
    setEntry("");
    setStopLoss("");
    setTakeProfit("");
    navigate(`/advanced-chart/${nextSymbol}`, { replace: true });
  }

  function toggleIndicator(id) {
    setEnabledIndicators((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  const handleDrawingComplete = useCallback((drawing) => {
    setDrawings((current) => [
      ...current,
      { ...drawing, id: `${Date.now()}-${current.length}` },
    ]);
  }, []);

  const handleChartReady = useCallback((chart) => {
    setChartApi(chart);
  }, []);

  function undoDrawing() {
    setDrawings((current) => current.slice(0, -1));
  }

  function clearDrawings() {
    setDrawings([]);
  }

  function resetTradePlan() {
    setEntry("");
    setStopLoss("");
    setTakeProfit("");
  }

  async function exportChartScreenshot() {
    if (!chartApi || screenshotBusy) return;

    setScreenshotBusy(true);
    setScreenshotMessage("");

    try {
      const canvas = chartApi.takeScreenshot();

      if (!canvas) {
        throw new Error("Chart screenshot unavailable.");
      }

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/png");
      });

      if (!blob) throw new Error("PNG image create nahi hua.");

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `SPL-TRADEX-${symbol}-${range}-${Date.now()}.png`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
      setScreenshotMessage("Chart PNG download start ho gaya.");
    } catch (err) {
      console.error("Screenshot export error:", err);
      setScreenshotMessage(
        "Screenshot export nahi hua. Browser download permission check karo."
      );
    } finally {
      setScreenshotBusy(false);
    }
  }

  const activeCount = Object.values(enabledIndicators).filter(Boolean).length;

  const panelSpace =
    (enabledIndicators.rsi ? 145 : 0) +
    (enabledIndicators.macd ? 165 : 0);

  const chartHeight = Math.max(
    240,
    typeof window !== "undefined"
      ? window.innerHeight - 500 - panelSpace
      : 430
  );

  const enoughForRSI = candles.length > 14;
  const enoughForMACD = candles.length >= 34;
  const enoughForBollinger = candles.length >= 20;

  return (
    <main className="fixed inset-0 z-[200] flex h-[100dvh] flex-col overflow-hidden bg-[#030914] text-white">
      <header className="shrink-0 border-b border-[#15304F] bg-[#071326]">
        <div className="flex min-h-14 items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/markets")}
              aria-label="Back to markets"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-[#00B8FF]"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#00B8FF]">
                SPL TRADEX PRO
              </p>
              <p className="truncate text-sm font-extrabold">
                Advanced Chart Terminal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/markets")}
            aria-label="Close chart terminal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-slate-300"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto border-t border-[#15304F] px-3 py-2.5 sm:px-5">
          <select
            value={symbol}
            onChange={(event) => changeSymbol(event.target.value)}
            aria-label="Select crypto asset"
            className="min-h-10 shrink-0 rounded-xl border border-[#1B4970] bg-[#0B1D36] px-3 text-xs font-extrabold text-white outline-none"
          >
            {Object.keys(COINS).map((coin) => (
              <option key={coin} value={coin}>{coin}/USD</option>
            ))}
          </select>

          <div className="mx-1 h-7 w-px shrink-0 bg-[#1B3859]" />

          <button
            type="button"
            onClick={() => setChartType("Candles")}
            aria-pressed={chartType === "Candles"}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              chartType === "Candles"
                ? "border-[#00B8FF]/50 bg-[#087BFF]/15 text-[#00B8FF]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            <CandlestickChart size={15} />
            Candles
          </button>

          <button
            type="button"
            onClick={() => setChartType("Line")}
            aria-pressed={chartType === "Line"}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              chartType === "Line"
                ? "border-[#00B8FF]/50 bg-[#087BFF]/15 text-[#00B8FF]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            <LineChart size={15} />
            Line
          </button>

          <button
            type="button"
            onClick={() => setIndicatorsOpen((value) => !value)}
            aria-expanded={indicatorsOpen}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              indicatorsOpen || activeCount
                ? "border-[#39FF14]/40 bg-[#39FF14]/10 text-[#39FF14]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-300"
            }`}
          >
            <Activity size={15} />
            Indicators {activeCount > 0 ? `(${activeCount})` : ""}
          </button>

          <button
            type="button"
            onClick={exportChartScreenshot}
            disabled={!chartApi || screenshotBusy || loading}
            className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[#39FF14]/40 bg-[#39FF14]/10 px-3 text-xs font-bold text-[#39FF14] disabled:opacity-40"
          >
            {screenshotBusy ? (
              <RefreshCw size={15} className="animate-spin" />
            ) : (
              <Camera size={15} />
            )}
            Screenshot
          </button>

          <button
            type="button"
            onClick={() => fetchChart(true)}
            disabled={loading || refreshing}
            aria-label="Refresh chart"
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-[#00B8FF] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading || refreshing ? "animate-spin" : ""}
            />
          </button>
        </div>

        {screenshotMessage && (
          <p className="border-t border-[#15304F] px-4 py-2 text-[10px] text-[#39FF14]">
            {screenshotMessage}
          </p>
        )}

        {indicatorsOpen && (
          <div className="border-t border-[#15304F] bg-[#08182C] px-3 py-3 sm:px-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <Settings2 size={14} />
              Technical indicators
            </div>

            <div className="flex flex-wrap gap-2">
              {INDICATORS.map((indicator) => {
                const active = enabledIndicators[indicator.id];
                const enoughCandles = candles.length >= indicator.period;

                return (
                  <button
                    key={indicator.id}
                    type="button"
                    onClick={() => toggleIndicator(indicator.id)}
                    disabled={!enoughCandles}
                    aria-pressed={active}
                    className={`min-h-10 rounded-xl border px-3 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-35 ${
                      active
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
                    }`}
                  >
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: indicator.color }}
                    />
                    {indicator.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => toggleIndicator("rsi")}
                disabled={!enoughForRSI}
                aria-pressed={enabledIndicators.rsi}
                className={`min-h-10 rounded-xl border px-3 text-xs font-bold disabled:opacity-35 ${
                  enabledIndicators.rsi
                    ? "border-purple-400/50 bg-purple-400/10 text-purple-300"
                    : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
                }`}
              >
                RSI 14
              </button>

              <button
                type="button"
                onClick={() => toggleIndicator("macd")}
                disabled={!enoughForMACD}
                aria-pressed={enabledIndicators.macd}
                className={`min-h-10 rounded-xl border px-3 text-xs font-bold disabled:opacity-35 ${
                  enabledIndicators.macd
                    ? "border-blue-400/50 bg-blue-400/10 text-blue-300"
                    : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
                }`}
              >
                MACD
              </button>

              <button
                type="button"
                onClick={() => toggleIndicator("bb")}
                disabled={!enoughForBollinger}
                aria-pressed={enabledIndicators.bb}
                className={`min-h-10 rounded-xl border px-3 text-xs font-bold disabled:opacity-35 ${
                  enabledIndicators.bb
                    ? "border-amber-400/50 bg-amber-400/10 text-amber-300"
                    : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
                }`}
              >
                Bollinger Bands
              </button>
            </div>

            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Available candles: {candles.length}. RSI needs more than 14,
              MACD needs at least 34, and Bollinger Bands needs 20 candles.
              Indicators are analytical tools, not guaranteed trade signals.
            </p>
          </div>
        )}
      </header>

      <section className="shrink-0 border-b border-[#15304F] bg-[#061226] px-3 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-slate-400">
              {COINS[symbol].name} · {symbol}/USD
            </p>
            <p className="mt-1 text-xl font-extrabold sm:text-2xl">
              {formatPrice(priceData?.current_price)}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-bold uppercase text-slate-500">
              24H Change
            </p>
            <p
              className={`mt-1 text-sm font-extrabold ${
                (priceData?.price_change_percentage_24h ?? 0) >= 0
                  ? "text-[#39FF14]"
                  : "text-[#EF4444]"
              }`}
            >
              {typeof priceData?.price_change_percentage_24h === "number"
                ? `${priceData.price_change_percentage_24h > 0 ? "+" : ""}${priceData.price_change_percentage_24h.toFixed(2)}%`
                : "—"}
            </p>
          </div>
        </div>
      </section>

      <TradePlanner
        symbol={symbol}
        side={tradeSide}
        setSide={setTradeSide}
        entry={entry}
        setEntry={setEntry}
        stopLoss={stopLoss}
        setStopLoss={setStopLoss}
        takeProfit={takeProfit}
        setTakeProfit={setTakeProfit}
        onReset={resetTradePlan}
      />

      <nav className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-[#15304F] bg-[#071326] px-3 py-2.5 sm:px-5">
        {Object.keys(RANGES).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRange(item)}
            aria-pressed={range === item}
            className={`min-h-9 shrink-0 rounded-lg border px-3 text-xs font-extrabold ${
              range === item
                ? "border-[#39FF14]/50 bg-[#39FF14] text-[#03110A]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-[#15304F] bg-[#08182C] px-3 py-2 sm:px-5">
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Draw
        </span>

        {DRAWING_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const active = drawingTool === tool.id;

          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setDrawingTool(tool.id)}
              aria-pressed={active}
              className={`flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-bold ${
                active
                  ? "border-[#00B8FF]/50 bg-[#087BFF]/15 text-[#00B8FF]"
                  : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
              }`}
            >
              <Icon size={14} />
              {tool.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={undoDrawing}
          disabled={drawings.length === 0}
          className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#1B3859] bg-[#0B1D36] px-3 text-[11px] font-bold text-slate-300 disabled:opacity-35"
        >
          <Undo2 size={14} />
          Undo
        </button>

        <button
          type="button"
          onClick={clearDrawings}
          disabled={drawings.length === 0}
          className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 text-[11px] font-bold text-red-300 disabled:opacity-35"
        >
          <Trash2 size={14} />
          Clear
        </button>
      </div>

      {drawingTool !== "none" && (
        <div className="shrink-0 border-b border-[#15304F] bg-[#0B1D36] px-3 py-2 text-[10px] text-[#00B8FF]">
          {drawingTool === "horizontal" &&
            "Chart par ek baar tap karo: Horizontal price level add hoga."}
          {drawingTool === "trendline" &&
            "Trendline banane ke liye chart par do alag points tap karo."}
          {drawingTool === "fibonacci" &&
            "Fibonacci levels banane ke liye chart par do price points tap karo."}
        </div>
      )}

      <section className="relative min-h-0 flex-1 overflow-auto bg-[#030914]">
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#030914]/90">
            <RefreshCw size={26} className="animate-spin text-[#00B8FF]" />
            <p className="text-xs font-semibold text-slate-400">
              Loading verified chart data...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
            <Activity size={32} className="text-amber-400" />
            <p className="mt-3 text-sm font-bold text-white">
              Chart data unavailable
            </p>
            <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">
              {error}
            </p>
            <button
              type="button"
              onClick={() => fetchChart(true)}
              className="mt-4 rounded-xl border border-[#00B8FF]/30 bg-[#087BFF]/15 px-4 py-3 text-xs font-bold text-[#00B8FF]"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && candles.length > 0 && (
          <>
            <div className="px-2 pt-2">
              <ChartCanvas
                candles={candles}
                chartType={chartType}
                enabledIndicators={enabledIndicators}
                height={chartHeight}
                drawingTool={drawingTool}
                drawings={drawings}
                tradePlan={tradePlan}
                onDrawingComplete={handleDrawingComplete}
                onChartReady={handleChartReady}
              />
            </div>

            {enabledIndicators.rsi && (
              <div className="mx-2 mt-2 overflow-hidden rounded-xl border border-[#15304F]">
                <div className="flex items-center justify-between bg-[#08182C] px-3 py-2">
                  <span className="text-xs font-bold text-purple-300">
                    RSI (14)
                  </span>
                  <span className="text-[10px] text-slate-500">
                    Overbought 70 · Oversold 30
                  </span>
                </div>
                <IndicatorPanel candles={candles} type="RSI" height={125} />
              </div>
            )}

            {enabledIndicators.macd && (
              <div className="mx-2 mt-2 overflow-hidden rounded-xl border border-[#15304F]">
                <div className="flex items-center justify-between bg-[#08182C] px-3 py-2">
                  <span className="text-xs font-bold text-blue-300">
                    MACD (12, 26, 9)
                  </span>
                  <span className="text-[10px] text-slate-500">
                    MACD · Signal · Histogram
                  </span>
                </div>
                <IndicatorPanel candles={candles} type="MACD" height={145} />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3 pt-3 text-[10px] text-slate-500">
              <span>{candles.length} historical candles · {granularity}</span>
              <span>Data by CoinGecko</span>
            </div>
          </>
        )}
      </section>

      <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#15304F] bg-[#071326] px-3 py-2.5 text-[9px] text-slate-500 sm:px-5">
        <span>SPL TRADEX PRO · Advanced Terminal</span>
        <span>Historical data may be delayed</span>
      </footer>
    </main>
  );
}
