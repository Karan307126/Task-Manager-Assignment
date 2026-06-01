function SkeletonBox({ width, height, style = {} }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: "var(--radius-sm)",
        background:
          "linear-gradient(90deg, var(--bg-hover) 25%, var(--bg-active) 50%, var(--bg-hover) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s ease infinite",
        ...style,
      }}
    />
  );
}

export function TaskCardSkeleton() {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <SkeletonBox width="60%" height={18} />
        <SkeletonBox
          width={72}
          height={22}
          style={{ borderRadius: "var(--radius-full)" }}
        />
      </div>
      <SkeletonBox width="90%" height={13} />
      <SkeletonBox width="70%" height={13} />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 4,
        }}
      >
        <SkeletonBox width={90} height={13} />
        <div style={{ display: "flex", gap: 8 }}>
          <SkeletonBox
            width={28}
            height={28}
            style={{ borderRadius: "var(--radius-sm)" }}
          />
          <SkeletonBox
            width={28}
            height={28}
            style={{ borderRadius: "var(--radius-sm)" }}
          />
        </div>
      </div>
      <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
}
