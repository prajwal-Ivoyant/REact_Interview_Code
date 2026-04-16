import { useState } from "react";
import Navbar from "./Navbar";  

const images = [
  "https://png.pngtree.com/thumb_back/fh260/background/20241019/pngtree-nature-high-resolution-desktop-wallpaper-hd-image_16414250.jpg",
  "https://m.media-amazon.com/images/I/710GjkD28nL._AC_UF1000,1000_QL80_.jpg",
  "https://rukminim2.flixcart.com/image/480/480/kxdl3m80/wall-decoration/4/f/h/backgrounds-nature-images-wallpaper-paper-poster-1-vp-201221-456-original-imag9uh6kbnf4wgj.jpeg?q=90",
  "https://plus.unsplash.com/premium_photo-1675198764473-30434364c8b6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmF0dXJlJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
  "https://wallpapers.com/images/hd/720p-nature-background-te0eo4yinuw49nh1.jpg",
];

const Corousell = () => {
  const [imageIndex, setImageIndex] = useState(0);

  const handlePrevious = () => {
    setImageIndex((imageIndex - 1 + 5) % 5);
  };

  const handleForward = () => {
    setImageIndex((imageIndex + 1) % 5);
  };

  console.log(imageIndex);

  return (
   <>
    <Navbar />
    <div style={{ display: "flex", alignItems: "center" }}>
      <div>
        <button onClick={handlePrevious}>previous</button>
      </div>
      <div >
        <img width={200} src={images[imageIndex]} alt="Image" />
      </div>
      <div>
        <button onClick={handleForward}>forward</button>
      </div>
    </div>
   </>
  );
};

export default Corousell;
