const Image = ({ src, alt, style, ...props }) => {
  return <img src={src} alt={alt} style={style} {...props} />;
};

export default Image;