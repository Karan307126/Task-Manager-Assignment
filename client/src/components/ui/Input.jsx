const Input = ({ label, error, ...props }) => {
  return (
    <div className="form-group">
      <label>{label}</label>

      <input {...props} />

      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

export default Input;
