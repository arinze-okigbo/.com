import Image from "next/image";

/**
 * Liquid-glass picture frame: a translucent bezel, a thin refraction rim and a
 * caption strip. Used only for the curated experience visuals, never as a
 * general image wrapper. Pointer sheen and 2deg tilt are applied by the
 * GlassPointer island; this component is server-renderable and static.
 *
 * kind "logo"  - a supplied or previous-employer mark centred on a glass card
 * kind "shot"  - a real screenshot or photo (gets the quiet scroll parallax)
 */
export function GlassPhoto({
  src,
  alt,
  caption,
  kind = "shot",
  sizes,
  priority = false,
  zoom,
  position,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  kind?: "logo" | "shot";
  sizes: string;
  priority?: boolean;
  /** Static scale for supplied artwork with a lot of empty margin. */
  zoom?: number;
  /** object-position for cropped photos. */
  position?: string;
  className?: string;
}) {
  const style = {
    ...(zoom ? { "--media-scale": zoom } : null),
    ...(position ? { "--media-pos": position } : null),
  } as React.CSSProperties;
  return (
    <figure className={`glass-photo is-${kind}${zoom ? " is-art" : ""} ${className}`.trim()} style={style}>
      <span className="glass-photo-media">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
      </span>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
