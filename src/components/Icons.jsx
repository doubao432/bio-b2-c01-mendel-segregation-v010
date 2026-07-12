import React from 'react';

function Icon({ children, size = 22, title, ...props }) {
  return (
    <svg
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function LeafIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20 4c-8 .3-14 4.5-14 11 3-3.6 6.5-5.9 10.6-7.1C12.7 10 9.8 13 8 17.2 14.7 18 20 12.6 20 4Z" fill="currentColor" stroke="none" />
      <path d="M7.8 15.7c-1.8 1-3 2.6-3.8 4.3" />
    </Icon>
  );
}

export function ResetIcon(props) {
  return (
    <Icon {...props}>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v6h6" />
    </Icon>
  );
}

export function HelpIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.7 9a2.4 2.4 0 1 1 3.8 1.9c-.9.6-1.5 1.1-1.5 2.1" />
      <path d="M12 17h.01" />
    </Icon>
  );
}

export function BookIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5Z" />
    </Icon>
  );
}

export function PlayIcon(props) {
  return (
    <Icon {...props}>
      <path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function PauseIcon(props) {
  return (
    <Icon {...props}>
      <path d="M8 5v14M16 5v14" />
    </Icon>
  );
}

export function StepBackIcon(props) {
  return (
    <Icon {...props}>
      <path d="m14 6-6 6 6 6" />
      <path d="M19 6v12" />
    </Icon>
  );
}

export function StepForwardIcon(props) {
  return (
    <Icon {...props}>
      <path d="m10 6 6 6-6 6" />
      <path d="M5 6v12" />
    </Icon>
  );
}

export function LockIcon(props) {
  return (
    <Icon {...props}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </Icon>
  );
}

export function CheckIcon(props) {
  return (
    <Icon {...props}>
      <path d="m5 12 4 4L19 6" />
    </Icon>
  );
}

export function ChartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </Icon>
  );
}

export function CloseIcon(props) {
  return (
    <Icon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Icon>
  );
}
