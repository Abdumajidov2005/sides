import { IoApertureOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { AiOutlineUser } from "react-icons/ai";
import { LuShoppingBasket } from "react-icons/lu";
import { MdOutlineStar } from "react-icons/md";
import { BiMessageRoundedDetail } from "react-icons/bi";
import { GrCodeSandbox } from "react-icons/gr";
import { MdOutlineIosShare } from "react-icons/md";

import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import "./App.css";
import { ImGlass } from "react-icons/im";
import { useEffect, useState } from "react";

function App() {
  const getData = [
    {
      id: 0,
      name: "Nikon Z5",
      price1: "899",
      price2: "1099.55",
      about:
        "Your full frame journey begins with the Z 5. Simple yet sophisticated, compact yet powerful, the Z 5 is built to grow with you. It's everything you'd expect from a full frame mirrorless camera—intense detail, expansive views, brilliant low light capabilities, 4K UHD video and more—plus all the innovative tools you need to push the limits of your creativity.",
      pictures: [
        "/imgs/c1.png",
        "/imgs/c2.png",
        "/imgs/c3.png",
        "/imgs/c4.png",
        "/imgs/c5.png",
      ],
    },
    {
      id: 1,
      name: "Nikon D7200",
      price1: "476",
      price2: "567.55",
      about:
        "For the first time, the exhilarating image quality, low-light capabilities and speed of a Nikon DSLR are available with the convenience of built-in Wi-Fi and Near Field Communication (NFC). Introducing the D7200, the new star of Nikon's DX-format line-up. Bring your creative vision to life with photos and videos that shine with sharpness and clarity. Shoot in nearly any light, from dawn until after dusk, and capture everything from sports and action to wildlife and everyday moments. Then share your beautiful images easier than ever with a compatible smart device. Whether you're a passionate photographer or videographer looking for a tool to ignite your creativity, a pro in need of a nimble second camera or someone looking for an ideal blend of versatility and convenience, the D7200 is ready for your challenge.xzczxc",
      pictures: [
        "/imgs/k1.jpg",
        "/imgs/k2.jpg",
        "/imgs/k3.jpg",
        "/imgs/k4.jpg",
        "/imgs/k5.jpg",
      ],
    },
    {
      id: 2,
      name: "Nikon D7500",
      price1: "399",
      price2: "599.55",
      about:
        "Class leading image quality, ISO range, image processing and metering equivalent to the award-winning D500 Large 922K dot, tilting LCD screen with touch functionalit.-point AF system with cross-type sensors and group-area AF paired with up to  fps continuous shooting capability4K Ultra HD and 1080p Full HD video with stereo sound, power aperture control, auto ISO, 4K UHD Time-Lapse and more",
      pictures: [
        "/imgs/v1.jpg",
        "/imgs/v2.jpg",
        "/imgs/v3.jpg",
        "/imgs/v4.jpg",
        "/imgs/v5.jpg",
      ],
    },
  ];

  const [write, setWrite] = useState(0);
  const [rasm, setRasm] = useState(getData[write].pictures[0]);

  useEffect(() => {
    setRasm(getData[write].pictures[0]);
  }, [write]);

  return (
    <>
      <header>
        <nav>
          <div className="nav_top">
            <div className="container">
              <p>Free Delivery on all order above 150$</p>
            </div>
          </div>
          <div className="nav_bottom">
            <div className="container">
              <div className="logo">
                <h2>
                  <IoApertureOutline />
                </h2>
                <p>sid</p>
              </div>
              <ul className="links">
                <li>Shop</li>
                <li>About us</li>
                <li>Compare</li>
                <li>FAQs</li>
                <li>Contact</li>
              </ul>
              <div className="icons">
                <p>
                  <FiSearch />
                </p>
                <p>
                  <AiOutlineUser />
                </p>
                <p>
                  <LuShoppingBasket />
                </p>
              </div>
            </div>
          </div>
        </nav>
        <div className="hero">
          <div className="container">
            <div className="hero_imgs">
              <div className="cards">
                <div className="boxs">
                  {getData[write].pictures.map((item, index) => {
                    return (
                      <div
                        onClick={() => {
                          console.log("asfsf");
                          setRasm(item);
                        }}
                        className="box"
                        key={index}
                      >
                        <img src={item} alt="" />
                      </div>
                    );
                  })}
                </div>
                <div className="main_img">
                  <img src={rasm} alt="" />
                </div>
              </div>
              <div className="about">
                <div className="begins">
                  <h1>Description</h1>
                  <p>-</p>
                </div>
                <p className="fulling">{getData[write].about}</p>
              </div>
            </div>
            <div className="information">
              <div className="line_verify">
                <h1>
                  <span>{write + 1 < 10 ? "0" + (write + 1) : write + 1}</span>{" "}
                  <span>/</span>{" "}
                  <span>
                    {" "}
                    {getData.length < 10
                      ? "0" + getData.length
                      : getData.length}
                  </span>
                </h1>
                <div className="arrows_line">
                  <p
                    onClick={() => {
                      if (write > 0) {
                        setWrite(write - 1);
                      } else {
                        setWrite(getData.length - 1);
                      }
                    }}
                  >
                    <FaAngleLeft />
                  </p>
                  <p
                    onClick={() => {
                      if (write < getData.length - 1) {
                        setWrite(write + 1);
                        console.log("salomn");
                      } else {
                        console.log("birdsaf");
                        setWrite(0);
                      }
                    }}
                  >
                    <FaAngleRight />
                  </p>
                </div>
              </div>
              <h1>{getData[write].name}</h1>
              <h2>
                <span>${getData[write].price1}</span> ${getData[write].price2}
              </h2>
              <div className="info">
                <h3>Options</h3>
                <div className="btns">
                  <button>Z 5 Body Only</button>
                  <button>24-50mm Lens Kit</button>
                </div>
              </div>
              <div className="sizes">
                <h3>Select color</h3>
                <div className="pixel">
                  <h4>134px</h4>
                  <h4>256px</h4>
                </div>
              </div>
              <div className="stars">
                <h5>4.2 (1653)</h5>
                <h3>
                  <span>
                    <MdOutlineStar />
                  </span>
                  <span>
                    <MdOutlineStar />
                  </span>
                  <span>
                    <MdOutlineStar />
                  </span>
                  <span>
                    <MdOutlineStar />
                  </span>
                </h3>
              </div>
              <div className="buys">
                <button>Add To Cart</button>
                <button>Buy It Now</button>
              </div>
              <div className="question">
                <div className="share">
                  <p>
                    <BiMessageRoundedDetail />
                  </p>
                  <h4>
                    Got any questions? <span>Contact us</span>
                  </h4>
                </div>
                <div className="share">
                  <p>
                    <GrCodeSandbox />
                  </p>
                  <h4>Free Shipping over $150</h4>
                </div>
                <div className="share">
                  <p>
                    <MdOutlineIosShare />
                  </p>
                  <h4>Share</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default App;
