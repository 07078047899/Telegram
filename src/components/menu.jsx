import "./css/menu.css";
import { IoIosMenu } from "react-icons/io";
import { IoSearchOutline } from "react-icons/io5";

const menu = () => {
    return (
    
         <div className="menu_bar">
  <div className="menu_icon_holder">
    <div className="menu_icon"><IoIosMenu /> </div>
  </div>
  <div className="serach_bar">
    <div className="search_icon">
              <IoSearchOutline />
              
              <div className="input">
                <input type="search" placeholder="Search" />
              </div>
            </div>
            
      
      <div className="menu_profile_img">
    <img src="src/assets/coffeelady.jpeg.avif" alt="" />
  </div>
  </div>
        </div>
 
  );
};

export default menu;
