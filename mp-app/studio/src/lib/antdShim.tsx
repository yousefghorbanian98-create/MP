import React, { useEffect, useState } from "react";

type AntdButtonVariant = "primary" | "default" | "link" | "text" | "dashed";
type Bivariant<T> = { bivarianceHack(value: T): void }["bivarianceHack"];
export type SelectValue = string | number;

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: string;
  message?: React.ReactNode;
  description?: React.ReactNode;
  showIcon?: boolean;
}
export const Alert: React.FC<AlertProps> = ({ type: _type, message, description, showIcon: _showIcon, role, className, ...rest }) => (
  <div role={role ?? "alert"} className={["rounded-xl border p-3 text-sm", className].filter(Boolean).join(" ")} {...rest}>
    {message && <div className="font-semibold">{message}</div>}
    {description && <div className="mt-1 text-ink-dim">{description}</div>}
  </div>
);

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  type?: AntdButtonVariant | React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  size?: "small" | "middle" | "large";
  icon?: React.ReactNode;
  block?: boolean;
  shape?: "default" | "circle" | "round";
  danger?: boolean;
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  loading?: boolean;
}
export const Button: React.FC<ButtonProps> = ({ type, size: _size, icon, block, shape: _shape, danger, children, className, onClick, disabled, htmlType, loading, ...rest }) => {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition";
  const variant =
    type === "primary"
      ? "bg-primary text-bg"
      : type === "link" || type === "text"
        ? "text-primary hover:underline"
        : "border border-primary/20 bg-surface text-ink";
  const dangerCls = danger ? " bg-danger text-white" : "";
  const btnType = htmlType ?? (type === "submit" ? "submit" : "button");
  return (
    <button type={btnType} disabled={disabled || loading} onClick={onClick} className={[base, variant, dangerCls, block && "w-full", className].filter(Boolean).join(" ")} {...rest}>
      {icon}
      {children}
    </button>
  );
};

export interface EmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  description?: React.ReactNode;
}
export const Empty: React.FC<EmptyProps> = ({ description, children, className, ...rest }) => (
  <div className={["py-6 text-center text-sm text-ink-dim", className].filter(Boolean).join(" ")} {...rest}>
    {description ?? children ?? "خالی"}
  </div>
);

export interface SpinProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "small" | "default" | "large";
}
export const Spin: React.FC<SpinProps> = ({ size, className, ...rest }) => (
  <span className={["inline-block animate-spin rounded-full border-2 border-primary border-t-transparent", size === "small" ? "h-4 w-4" : "h-6 w-6", className].filter(Boolean).join(" ")} {...rest} />
);

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: string;
}
export const Tag: React.FC<TagProps> = ({ color, children, className, style, ...rest }) => (
  <span
    className={["inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold", !color && "bg-primary/10 text-primary", className].filter(Boolean).join(" ")}
    style={color ? { backgroundColor: color, color: "white", ...style } : style}
    {...rest}
  >
    {children}
  </span>
);

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: number | "small" | "default" | "large";
  style?: React.CSSProperties;
}
export const Avatar: React.FC<AvatarProps> = ({ children, style, size: _size, className, ...rest }) => (
  <span className={["inline-flex items-center justify-center rounded-full bg-surface text-ink", className].filter(Boolean).join(" ")} style={style} {...rest}>
    {children}
  </span>
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  dot?: boolean;
  status?: string;
}
export const Badge: React.FC<BadgeProps> = ({ dot, children, status: _status, className, ...rest }) => (
  <span className={["relative inline-flex", className].filter(Boolean).join(" ")} {...rest}>
    {children}
    {dot && <span className="absolute -top-1 -end-1 h-2 w-2 rounded-full bg-primary" />}
  </span>
);

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  bordered?: boolean;
  size?: "small" | "default";
}
export const Card: React.FC<CardProps> = ({ children, bordered: _bordered, size: _size, className, ...rest }) => (
  <div className={["rounded-2xl border border-primary/10 bg-surface p-4", className].filter(Boolean).join(" ")} {...rest}>
    {children}
  </div>
);

export type DividerProps = React.HTMLAttributes<HTMLHRElement>;
export const Divider: React.FC<DividerProps> = ({ className, ...rest }) => (
  <hr className={["my-3 border-primary/10", className].filter(Boolean).join(" ")} {...rest} />
);

export interface DrawerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  open?: boolean;
  onClose?: () => void;
  placement?: string;
  width?: number | string;
}
export const Drawer: React.FC<DrawerProps> = ({ title, open, onClose, placement: _placement, width, children, className, ...rest }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex" {...rest}>
      <button type="button" aria-label="بستن" className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className={["relative z-10 h-full w-full max-w-md bg-surface p-4 shadow-lg", className].filter(Boolean).join(" ")} style={{ width }}>
        {title && <div className="mb-3 text-lg font-bold">{title}</div>}
        {children}
        <button type="button" className="mt-3 text-sm text-ink-dim" onClick={onClose}>
          بستن
        </button>
      </div>
    </div>
  );
};

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  open?: boolean;
  onOk?: () => void;
  onCancel?: () => void;
  footer?: React.ReactNode | null;
  centered?: boolean;
  okText?: React.ReactNode;
  cancelText?: React.ReactNode;
  okButtonProps?: { disabled?: boolean; loading?: boolean; danger?: boolean };
  confirmLoading?: boolean;
  loading?: boolean;
}
export const Modal: React.FC<ModalProps> = ({ title, open, onOk, onCancel, footer, children, centered: _centered, className, okText, cancelText, okButtonProps, confirmLoading, loading: loadingProp, ...rest }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  if (!open) return null;
  const disabled = okButtonProps?.disabled;
  const loading = okButtonProps?.loading || confirmLoading || loadingProp;
  return (
    <div role="dialog" aria-modal="true" aria-label={typeof title === "string" ? title : undefined} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" {...rest}>
      <div className={["w-full max-w-lg rounded-2xl bg-surface p-5 shadow-lg", className].filter(Boolean).join(" ")}>
        {title && <div className="mb-3 text-lg font-bold">{title}</div>}
        <div>{children}</div>
        {footer !== null && (
          <div className="mt-4 flex justify-end gap-2">
            {footer ? (
              footer
            ) : (
              <>
                <button type="button" className="rounded-xl px-3 py-2 text-sm text-ink-dim hover:bg-surface" onClick={onCancel}>
                  {cancelText ?? "انصراف"}
                </button>
                <button type="button" disabled={disabled || loading} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-bg disabled:opacity-50" onClick={onOk}>
                  {loading ? "..." : (okText ?? "تأیید")}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export interface PopconfirmProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  title?: React.ReactNode;
  onConfirm?: () => void;
  okText?: React.ReactNode;
  cancelText?: React.ReactNode;
  children?: React.ReactNode;
}
export const Popconfirm: React.FC<PopconfirmProps> = ({ title, onConfirm, okText, cancelText, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      {/* children are interactive (usually a Button); its click/keyboard activation bubbles here */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <span onClick={() => setOpen(true)}>{children}</span>
      {open && (
        <span className="absolute z-10 mt-2 rounded-xl border border-primary/20 bg-surface p-3 shadow-lg">
          {title && <div className="mb-2 text-sm">{title}</div>}
          <span className="flex gap-2">
            <button type="button" className="rounded-xl bg-primary px-3 py-1 text-sm font-semibold text-bg" onClick={() => { setOpen(false); onConfirm?.(); }}>
              {okText ?? "تأیید"}
            </button>
            <button type="button" className="rounded-xl px-3 py-1 text-sm text-ink-dim" onClick={() => setOpen(false)}>
              {cancelText ?? "انصراف"}
            </button>
          </span>
        </span>
      )}
    </span>
  );
};

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "line" | "circle";
  percent?: number;
  size?: number | "small" | "default";
  strokeColor?: string;
  trailColor?: string;
  strokeWidth?: number;
  format?: (percent?: number) => React.ReactNode;
  showInfo?: boolean;
}
export const Progress: React.FC<ProgressProps> = ({ type, percent, size, strokeColor, trailColor, strokeWidth, format, showInfo: _showInfo, className, ...rest }) => {
  const pct = typeof percent === "number" ? percent : 0;
  if (type === "circle") {
    return (
      <div className={["relative inline-flex items-center justify-center", className].filter(Boolean).join(" ")} {...rest}>
        <svg width={typeof size === "number" ? size : 80} height={typeof size === "number" ? size : 80} viewBox="0 0 36 36">
          <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={trailColor ?? "rgb(238, 238, 238)"} strokeWidth={strokeWidth ?? 3} />
          <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={strokeColor ?? "rgb(0, 184, 106)"} strokeWidth={strokeWidth ?? 3} strokeDasharray={`${pct}, 100`} />
        </svg>
        {format && <span className="absolute">{format(percent)}</span>}
      </div>
    );
  }
  return (
    <div className={["h-2 w-full overflow-hidden rounded-full bg-primary/10", className].filter(Boolean).join(" ")} {...rest}>
      <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
    </div>
  );
};

export interface SegmentedOption { label: React.ReactNode; value: SelectValue; }
export interface SegmentedProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options?: Array<string | SegmentedOption>;
  value?: SelectValue;
  onChange?: Bivariant<SelectValue>;
  ariaLabel?: string;
}
export const Segmented: React.FC<SegmentedProps> = ({ options, value, onChange, ariaLabel, className, ...rest }) => {
  const opts = (options ?? []).map((o: string | SegmentedOption) => (typeof o === "string" ? { label: o, value: o } : o));
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={["inline-flex gap-1 rounded-full bg-surface p-1", className].filter(Boolean).join(" ")} {...rest}>
      {opts.map((o: SegmentedOption) => (
        <button
          key={String(o.value)}
          type="button"
          aria-pressed={value === o.value}
          className={["rounded-full px-3 py-1 text-sm", value === o.value ? "bg-primary text-bg" : "text-ink-dim"].filter(Boolean).join(" ")}
          onClick={() => onChange?.(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
};

export interface SelectProps<T extends SelectValue = SelectValue> extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "value" | "onChange"> {
  size?: "small" | "middle" | "large" | number;
  value?: T | null;
  onChange?: Bivariant<T>;
  options?: Array<{ value: T; label?: React.ReactNode }>;
  placeholder?: React.ReactNode;
  children?: React.ReactNode;
}
function SelectImpl<T extends SelectValue = SelectValue>({ value, onChange, options, children, placeholder, size: _size, className, ...rest }: SelectProps<T>): React.ReactElement {
  let opts: Array<{ value: T; label: React.ReactNode }> = [];
  if (Array.isArray(options)) {
    opts = options.map((o: { value: T; label?: React.ReactNode }) => ({ value: o.value, label: (o.label ?? o.value) as React.ReactNode }));
  }
  const childOpts: Array<{ value: T; label: React.ReactNode }> = [];
  React.Children.forEach(children, (child) => {
    const c = child as React.ReactElement<{ value?: T; children?: React.ReactNode }> | null;
    if (!c || c.props?.value === undefined) return;
    childOpts.push({ value: c.props.value, label: c.props.children });
    return;
  });
  if (!opts.length && childOpts.length) opts = childOpts;

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const raw = e.target.value;
    const found = opts.find((o) => String(o.value) === raw);
    onChange?.(found ? found.value : (raw as T));
  }

  return (
    <select
      className={["w-full rounded-xl border border-primary/20 bg-surface px-3 py-2 text-sm", className].filter(Boolean).join(" ")}
      value={value === undefined || value === null ? "" : String(value)}
      onChange={handleChange}
      {...rest}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {opts.map((o) => (
        <option key={String(o.value)} value={String(o.value)}>
          {o.label}
        </option>
      ))}
      {!opts.length && children}
    </select>
  );
}
const SelectOption: React.FC<{ value: SelectValue; children?: React.ReactNode }> = ({ value, children }) => <option value={value}>{children}</option>;
export const Select = Object.assign(SelectImpl, { Option: SelectOption });

export type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;
export const TextArea: React.FC<TextAreaProps> = ({ className, ...rest }) => (
  <textarea className={["w-full rounded-xl border border-primary/20 bg-surface px-3 py-2 text-sm", className].filter(Boolean).join(" ")} {...rest} />
);

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix" | "size"> {
  size?: "small" | "middle" | "large" | number;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}
export const Input: React.FC<InputProps> = ({ prefix, suffix, size: _size, className, ...rest }) => {
  if (prefix || suffix) {
    return (
      <span className="inline-flex w-full items-center gap-2 rounded-xl border border-primary/20 bg-surface px-3 py-2">
        {prefix}
        <input className={["w-full bg-transparent text-sm outline-none", className].filter(Boolean).join(" ")} {...rest} />
        {suffix}
      </span>
    );
  }
  return <input className={["w-full rounded-xl border border-primary/20 bg-surface px-3 py-2 text-sm", className].filter(Boolean).join(" ")} {...rest} />;
};

export interface InputNumberProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size" | "value"> {
  size?: "small" | "middle" | "large" | number;
  value?: string | number | null;
  onChange?: Bivariant<string | number | null>;
  controls?: boolean;
  stringMode?: boolean;
  min?: number;
  max?: number;
  step?: number;
}
export const InputNumber: React.FC<InputNumberProps> = ({ value, onChange, size: _size, stringMode, className, ...rest }) => {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (raw === "") {
      onChange?.(null);
      return;
    }
    if (stringMode) {
      onChange?.(raw);
      return;
    }
    const n = Number(raw);
    onChange?.(Number.isNaN(n) ? null : n);
  }
  return (
    <input
      type="number"
      className={["w-full rounded-xl border border-primary/20 bg-surface px-3 py-2 text-sm", className].filter(Boolean).join(" ")}
      value={value === null || value === undefined ? "" : value}
      onChange={handleChange}
      {...rest}
    />
  );
};

export interface StatisticProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  value?: React.ReactNode;
  suffix?: React.ReactNode;
}
export const Statistic: React.FC<StatisticProps> = ({ title, value, suffix, className, ...rest }) => (
  <div className={["text-sm", className].filter(Boolean).join(" ")} {...rest}>
    {title && <div className="text-ink-dim">{title}</div>}
    <div className="text-lg font-bold">{value}{suffix}</div>
  </div>
);

export interface TableColumn<T = unknown> { key?: string | number; dataIndex?: string; title?: React.ReactNode; render?: (value: unknown, row: T, index: number) => React.ReactNode; }
export interface TableProps<T = unknown> extends React.HTMLAttributes<HTMLTableElement> {
  columns?: TableColumn<T>[];
  dataSource?: readonly T[];
  rowKey?: string | ((row: T) => string | number);
  pagination?: unknown;
  size?: string;
}
export function Table<T = unknown>({ columns, dataSource, rowKey, pagination: _pagination, size: _size, className, ...rest }: TableProps<T>): React.ReactElement {
  const rows: readonly T[] = Array.isArray(dataSource) ? dataSource : [];
  const getKey = (row: T, i: number) => {
    if (typeof rowKey === "function") return rowKey(row);
    const obj = row as Record<string, unknown>;
    if (rowKey) return (obj?.[rowKey] as string | number) ?? i;
    return (obj?.key as string | number) ?? i;
  };
  return (
    <table className={["w-full text-sm", className].filter(Boolean).join(" ")} {...rest}>
      <thead>
        <tr>
          {(columns ?? []).map((c: TableColumn<T>, i: number) => (
            <th key={c.key ?? c.dataIndex ?? i} className="border-b border-primary/10 px-2 py-1 text-start font-semibold">
              {c.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row: T, ri: number) => (
          <tr key={getKey(row, ri) as React.Key}>
            {(columns ?? []).map((c: TableColumn<T>, ci: number) => {
              const val = c.dataIndex ? (row as Record<string, unknown>)?.[c.dataIndex] : undefined;
              const content = (c.render ? c.render(val, row, ri) : val) as React.ReactNode;
              return (
                <td key={c.key ?? c.dataIndex ?? ci} className="border-b border-primary/10 px-2 py-1">
                  {content}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  title?: React.ReactNode;
  children?: React.ReactNode;
}
export const Tooltip: React.FC<TooltipProps> = ({ title, children, className, ...rest }) => (
  <span className={["relative inline-flex group", className].filter(Boolean).join(" ")} {...rest}>
    {children}
    {title != null && (
      <span className="pointer-events-none absolute bottom-full start-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-bg opacity-0 transition group-hover:opacity-100" role="tooltip">
        {title}
      </span>
    )}
  </span>
);

export interface UploadProps extends React.HTMLAttributes<HTMLLabelElement> {
  accept?: string;
  beforeUpload?: (file: File) => boolean | void;
  showUploadList?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}
export const Upload: React.FC<UploadProps> = ({ accept, beforeUpload, showUploadList: _showUploadList, multiple, children, className, ...rest }) => {
  return (
    <label className={["inline-block", className].filter(Boolean).join(" ")} {...rest}>
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const files = Array.from(e.target.files ?? []);
          for (const file of files) {
            if (beforeUpload) {
              const result = beforeUpload(file);
              if (result === false) continue;
            }
          }
          e.target.value = "";
        }}
      />
      {children}
    </label>
  );
};

export interface MessageOpts {
  content?: React.ReactNode;
  duration?: number;
}
export interface MessageApi {
  info: (opts: MessageOpts) => void;
  success: (opts: MessageOpts) => void;
  error: (opts: MessageOpts) => void;
  warning: (opts: MessageOpts) => void;
}
export const message = {
  useMessage: (): [MessageApi, React.ReactElement] => {
    const api: MessageApi = {
      info: (_opts: MessageOpts) => {},
      success: (_opts: MessageOpts) => {},
      error: (_opts: MessageOpts) => {},
      warning: (_opts: MessageOpts) => {},
    };
    const holder = React.createElement("div", { "data-message-holder": true });
    return [api, holder];
  },
};
