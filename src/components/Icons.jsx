function Icon({ children, size = 18, stroke = 2, className = '', ...props }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`tabler-icon${className ? ` ${className}` : ''}`} {...props}>
      {children}
    </svg>
  );
}

export function IconBrandWhatsapp(props) {
  return <Icon {...props}><path d="M3 21l1.65-3.8A8.96 8.96 0 0 1 3 12a9 9 0 1 1 3.2 6.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a.5.5 0 0 0 1 0c0 1.5 1.5 3 3 3 .5 0 .5-.5.5-.5v-1a.5.5 0 0 0-1 0v.5" /></Icon>;
}

export function IconPlus(props) { return <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>; }
export function IconMinus(props) { return <Icon {...props}><path d="M5 12h14" /></Icon>; }
export function IconArrowUp(props) { return <Icon {...props}><path d="M12 19V5M5 12l7-7 7 7" /></Icon>; }
export function IconArrowRight(props) { return <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>; }
export function IconX(props) { return <Icon {...props}><path d="M18 6 6 18M6 6l12 12" /></Icon>; }
export function IconStar(props) { return <Icon {...props}><path d="m12 3 2.8 5.67 6.2.9-4.5 4.4 1.06 6.2L12 17.25 6.44 20.17 7.5 13.97 3 9.57l6.2-.9L12 3z" /></Icon>; }
export function IconSparkles(props) { return <Icon {...props}><path d="m12 3-1.4 4.1L7 8.5l3.6 1.4L12 14l1.4-4.1L17 8.5l-3.6-1.4L12 3zM19 14l-.7 2.3L16 17l2.3.7L19 20l.7-2.3L22 17l-2.3-.7L19 14zM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14z" /></Icon>; }
