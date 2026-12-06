interface LoopVideoProps {
  src: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

/**
 * GIF 를 대신하는 mp4 움짤. GIF 처럼 소리 없이 자동·반복 재생한다.
 * 파일은 오디오 트랙을 빼고(-an) 인코딩해 자동재생 정책에 걸리지 않는다.
 */
export default function LoopVideo({
  src,
  label,
  className,
  onClick,
}: LoopVideoProps) {
  return (
    <video
      className={className}
      src={src}
      aria-label={label}
      onClick={onClick}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}
