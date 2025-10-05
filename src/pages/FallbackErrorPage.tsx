interface FallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

const FallbackErrorPage: React.FC<FallbackProps> = ({
  error,
  resetErrorBoundary,
}) => {
  return (
    <div>
      <p>Ooops...</p>
      <p>Something went wrong: {error.message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
};

export default FallbackErrorPage;
