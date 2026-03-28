type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="text-center mb-16">
      <h2
        className="font-black tracking-tighter leading-none inline-block"
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#3b82f6",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-sm font-bold uppercase"
          style={{ letterSpacing: "0.2em", color: "rgba(255,255,255,0.25)" }}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-5 mx-auto" style={{ width: 40, height: 1, background: "rgba(59,130,246,0.35)" }} />
    </div>
  );
}