import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className, size = 24 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)" aria-label="Brand logo">
      <path fillRule="evenodd" clipRule="evenodd"
        d="M14.11 8.791c-.151.001-.303.02-.451.057a5.835 5.835 0 0 0-4.906-4.359 1.92 1.92 0 0 1 .852-1.765L9.476 2.4s-1.577.492-1.76 1.847c-.078-.369-.814-.83-1.178-.917l-.181.293c.326.198.546.532.6.911a5.835 5.835 0 0 0-4.611 4.314 1.887 1.887 0 0 0-2.057.832 1.903 1.903 0 0 0 .147 2.221c.522.63 1.388.854 2.148.553.161.403.367.788.614 1.146l1.568-1.061-.013-.018a3.889 3.889 0 0 1-.711-2.107 2.812 2.812 0 0 1 .713-2.23 2.096 2.096 0 0 1 3.143.402h.208a2.096 2.096 0 0 1 3.143-.402c.55.604.81 1.418.713 2.23a3.888 3.888 0 0 1-.71 2.107l-.014.018 1.568 1.061c.247-.358.453-.742.614-1.146a1.884 1.884 0 0 0 2.043-.442c.53-.546.684-1.358.389-2.06a1.89 1.89 0 0 0-1.742-1.16ZM1.859 11.248a.559.559 0 0 1-.558-.56.559.559 0 0 1 .87-.463c.005.294.025.588.06.88a.556.556 0 0 1-.372.143Zm12.29 0a.557.557 0 0 1-.372-.143c.034-.292.054-.586.059-.88a.554.554 0 0 1 .87.465.56.56 0 0 1-.558.559Z" />
    </svg>
  );
}

export function BellIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M7.995 0a.75.75 0 0 1 .743.649l.007.102v.785a5.754 5.754 0 0 1 5 5.47l.005.237v2.353l1.188 2.897a.751.751 0 0 1-.506 1.012l-.094.018-.098.006-3.74-.023-.005.156a2.501 2.501 0 0 1-4.99 0l-.005-.184-3.758-.02a.75.75 0 0 1-.72-.951l.033-.093L2.25 9.59V7.243a5.754 5.754 0 0 1 4.994-5.706l.001-.786A.75.75 0 0 1 7.995 0zM7 13.487v.01a1 1 0 0 0 2 .002l-2-.012zM8 2.989l-.206.005a4.252 4.252 0 0 0-4.039 4.043l-.005.206v2.502a.751.751 0 0 1-.027.198l-.032.095-.816 1.923 10.248.06-.817-1.991-.03-.093-.02-.095-.006-.097V7.243a4.252 4.252 0 0 0-4.044-4.249L8 2.99z" />
    </svg>
  );
}

export function HelpIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm-.035 10.09c.375 0 .686.28.735.643l.006.101v.321a.743.743 0 0 1-.74.745.743.743 0 0 1-.735-.644l-.007-.101v-.32c0-.412.332-.746.741-.746zm0-8.94C9.603 2.65 11 4.052 11 5.697c0 .597-.258 1.285-.62 1.812a2.06 2.06 0 0 1-.381.407l-.134.107-.478.367c-.466.377-.669.714-.68 1.282a.743.743 0 0 1-.758.728.743.743 0 0 1-.725-.76c.021-.988.395-1.676 1.071-2.274l.215-.179.534-.41a.73.73 0 0 0 .116-.115c.204-.297.357-.706.357-.965 0-.822-.732-1.557-1.552-1.557-.76 0-1.407.626-1.476 1.401l-.006.138a.743.743 0 0 1-.742.745A.743.743 0 0 1 5 5.68C5 4.03 6.332 2.65 7.965 2.65z" />
    </svg>
  );
}

export function HomeIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M4.245 1a.75.75 0 0 1 .102 1.494l-.102.007h-.741v2.135l4.012-3.454a.75.75 0 0 1 .881-.072l.098.072L15.74 7.43a.75.75 0 0 1-.891 1.203l-.09-.066-.752-.65v6.034c0 .541-.409.987-.935 1.044l-.115.006H3.054a1.05 1.05 0 0 1-1.045-.936l-.006-.114V7.909l-.763.657a.75.75 0 0 1-.98 0l-.078-.08a.75.75 0 0 1 0-.979l.079-.078 1.742-1.501V1.75a.75.75 0 0 1 .649-.743L2.754 1h1.491zm3.76 1.74L3.503 6.616V13.5h2.001V7.757a.75.75 0 0 1 .65-.744l.101-.006h3.501a.75.75 0 0 1 .744.648l.006.102v5.742h2.001V6.692l.005-.066L8.005 2.74zm1 5.767h-2v4.992h2V8.507z" />
    </svg>
  );
}

export function PlusIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M8 1a.75.75 0 0 1 .75.75v5.5h5.5a.75.75 0 1 1 0 1.5h-5.5v5.5a.75.75 0 1 1-1.5 0v-5.5h-5.5a.75.75 0 0 1 0-1.5h5.5v-5.5A.75.75 0 0 1 8 1z" />
    </svg>
  );
}

export function SearchIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M6.5 0C10.09 0 13 2.912 13 6.503a6.477 6.477 0 0 1-1.404 4.037l4.183 4.18a.75.75 0 0 1-1.06 1.061l-4.183-4.18A6.502 6.502 0 0 1 0 6.503 6.502 6.502 0 0 1 6.5 0zm0 1.5c-2.761 0-5 2.24-5 5.003a5.001 5.001 0 1 0 10 0 5.001 5.001 0 0 0-5-5.002z" />
    </svg>
  );
}

export function CalendarIcon({ className, size = 14 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-muted)">
      <path d="M11.75 1a.75.75 0 0 1 .75.75V3H14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h1.5V1.75a.75.75 0 0 1 1.5 0V3h6V1.75a.75.75 0 0 1 .75-.75zm1.75 6.5h-11v6h11v-6zm0-3h-11V6h11V4.5z" />
    </svg>
  );
}

export function ChartIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M0 15.246a.75.75 0 0 1 .75-.75l1.252.001L2 8.954a.95.95 0 0 1 .84-.944l.11-.006H5.5v-3.05a.95.95 0 0 1 .84-.944l.11-.006H9V.954A.95.95 0 0 1 9.84.01l.11-.006h3.1a.95.95 0 0 1 .944.839l.006.11.003 13.544h1.247a.75.75 0 1 1 0 1.5h-1.247V16h-12v-.003H.75a.75.75 0 0 1-.75-.75zM10.5 1.504l.003 12.993h2L12.5 1.504h-2zm-3.5 4 .003 8.993h2L9 5.504H7zm-3.5 4 .003 4.993h2L5.5 9.504h-2z" />
    </svg>
  );
}

export function WarningIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="#e8a027">
      <path fillRule="evenodd" clipRule="evenodd"
        d="M16 8C16 12.4183 12.4183 16 8 16 3.58172 16 0 12.4183 0 8 0 3.58172 3.58172 0 8 0 12.4183 0 16 3.58172 16 8ZM8 10.7546C7.6203 10.7546 7.30651 11.034 7.25685 11.3965L7.25 11.4973V11.7573L7.25685 11.8581C7.30651 12.2206 7.6203 12.5 8 12.5 8.3797 12.5 8.69349 12.2206 8.74315 11.8581L8.75 11.7573V11.4973L8.74315 11.3965C8.69349 11.034 8.3797 10.7546 8 10.7546ZM7.25685 4.1419C7.30651 3.7794 7.6203 3.5 8 3.5 8.3797 3.5 8.69349 3.7794 8.74315 4.1419L8.75 4.24268V8.78661L8.74315 8.88739C8.69349 9.24989 8.3797 9.52929 8 9.52929 7.6203 9.52929 7.30651 9.24989 7.25685 8.88739L7.25 8.78661V4.24268L7.25685 4.1419Z" />
    </svg>
  );
}

export function CheckIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="#fff">
      <path d="M14.716 2.226a.747.747 0 0 1 1.06-.01.757.757 0 0 1 .082.98l-.072.086-10.25 10.492a.747.747 0 0 1-.98.079l-.085-.074L.224 9.51a.757.757 0 0 1 0-1.066.747.747 0 0 1 .976-.073l.084.073 3.712 3.732 9.72-9.95z" />
    </svg>
  );
}

export function CaretIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M13.254 4c.19.001.38.088.526.26.267.316.29.81.073 1.158l-.073.1L8.53 11.74l-.084.086a.66.66 0 0 1-.901-.007l-.076-.08L2.22 5.523l-.073-.1a1.024 1.024 0 0 1 0-1.058l.073-.1.084-.085a.674.674 0 0 1 .446-.175V4h10.504z" />
    </svg>
  );
}

export function DotsIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M2 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm12 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
    </svg>
  );
}

export function ChevronLeftIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M11.77 13.708a.75.75 0 0 1-.955 1.151l-.085-.07-6.499-6.25a.75.75 0 0 1-.076-.995l.076-.085L10.73 1.21a.751.751 0 0 1 1.115.999l-.074.082L5.835 8l5.936 5.709z" />
    </svg>
  );
}

export function ChevronRightIcon({ className, size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} fill="var(--color-dark)">
      <path d="M4.231 13.708a.75.75 0 0 0 .956 1.151l.085-.07 6.499-6.25a.75.75 0 0 0 .076-.995l-.076-.085L5.272 1.21a.751.751 0 0 0-1.115.999l.074.082L10.167 8 4.23 13.708z" />
    </svg>
  );
}

export function AdCardIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" width="52" height="52" className={className}>
      <path d="M22.667 26.667C25.613 26.667 28 24.279 28 21.333 28 18.388 25.613 16 22.667 16 19.722 16 17.334 18.388 17.334 21.333c0 2.946 2.388 5.334 5.333 5.334z" fill="#f9be00" />
      <path d="M44 37.333c2.945 0 5.333-2.387 5.333-5.333S46.945 26.667 44 26.667 38.666 29.054 38.666 32 41.054 37.333 44 37.333z" fill="#d0d2d3" />
      <path d="M24 50.667c2.945 0 5.333-2.388 5.333-5.334S26.945 40 24 40s-5.334 2.388-5.334 5.333c0 2.946 2.388 5.334 5.334 5.334z" fill="#f9be00" />
      <path d="M41.163 56H18.147L6.561 35.946" stroke="#333e48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 45.333L32 32H4.293L18.146 8h27.707L37.333 21.333H24" stroke="#333e48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48.333 12.296L59.706 32l-13.853 24L38.666 41.333 44 32" stroke="#333e48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
