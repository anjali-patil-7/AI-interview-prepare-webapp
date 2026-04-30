interface LoaderProps {
  size?: "sm" | "md" | "lg";
  fullPage?: boolean;
}

export default function Loader({ size = "lg", fullPage = false }: LoaderProps) {
  const spinner = <span className={`spinner spinner-page`} />;

  if (fullPage) {
    return <div className="page-loader">{spinner}</div>;
  }

  return <span className={`spinner spinner-${size}`} />;
}
