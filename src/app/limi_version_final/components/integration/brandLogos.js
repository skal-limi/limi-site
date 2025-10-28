// Render brand logos from SVG files
export const renderBrandLogo = (iconPath, color) => {
  const size = 48;
  
  // Extract the brand name from the icon path
  const match = iconPath.match(/Brand=([^.]+\.svg)/);
  const brandName = match ? match[1].replace(/\.svg$/, '') : '';
  
  return (
    <div style={{
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <img 
        src={iconPath} 
        alt={brandName.replace(/-/g, ' ')}
        style={{
          width: '70%',
          height: '70%',
          objectFit: 'contain'
        }}
      />
    </div>
  );
};