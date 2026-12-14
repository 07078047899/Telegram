import "./css/ProfileMenu.css";
import { RxSwitch } from "react-icons/rx";

const ProfileMenu = (props) => {
  return props.item ? (
    <div className="menu-container">
      <div className="menu-icon">{props.ico}</div>
      <span>{props.list1}</span>
    </div>
  ) : (
    <div
      style={{
        width: "100%",
        // height: "8%",
        display: "flex",
        alignItems: "center",
        gap: "9rem",
      }}
    >
      <aside style={{ width: "60%", display: "flex", gap: "1rem" }}>
        <div className="menu-icon">{props.ico}</div>
        <span
          style={{ fontFamily: "system-ui", fontSize: "18px", color: "white" }}
        >
          {props.list1}
        </span>
      </aside>
      <div style={{ fontSize: "31px", color: "white" }}>
        <RxSwitch />
      </div>
    </div>
  );
};

export default ProfileMenu;