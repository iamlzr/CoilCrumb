import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { findZone, Zone } from "./data";

export type OrderMode = "pickup" | "delivery";

export interface Line {
  key: string;
  name: string;
  detail?: string;
  price: number;
  qty: number;
  glaze?: string;
  filling?: string;
  sprinkles?: string[];
}

interface OrderState {
  mode: OrderMode;
  setMode: (m: OrderMode) => void;
  lines: Line[];
  addLine: (line: Omit<Line, "key" | "qty"> & { qty?: number; key?: string }) => void;
  changeQty: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  zone: Zone | null;
  postcode: string;
  setPostcode: (p: string) => void;
  cartOpen: boolean;
  setCartOpen: (b: boolean) => void;
  toast: string | null;
  ping: (msg: string) => void;
}

const Ctx = createContext<OrderState | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<OrderMode>("pickup");
  const [lines, setLines] = useState<Line[]>([]);
  const [postcode, setPostcode] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const ping = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const addLine = useCallback(
    (line: Omit<Line, "key" | "qty"> & { qty?: number; key?: string }) => {
      const key = line.key ?? `${line.name}-${Date.now()}`;
      setLines((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + (line.qty ?? 1) } : l));
        }
        return [...prev, { ...line, key, qty: line.qty ?? 1 }];
      });
    },
    []
  );

  const changeQty = useCallback((key: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const zone = useMemo(() => (postcode ? findZone(postcode) : null), [postcode]);
  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.price * l.qty, 0), [lines]);
  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);
  const deliveryFee =
    mode === "delivery" && zone ? (subtotal >= zone.freeOver ? 0 : zone.fee) : 0;
  const total = subtotal + deliveryFee;

  const value: OrderState = {
    mode,
    setMode,
    lines,
    addLine,
    changeQty,
    removeLine,
    clear,
    count,
    subtotal,
    deliveryFee,
    total,
    zone,
    postcode,
    setPostcode,
    cartOpen,
    setCartOpen,
    toast,
    ping,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOrder(): OrderState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}
