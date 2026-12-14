import "./css/Telegram.css";

import { GrAttachment } from "react-icons/gr";
import { FaFaceSmile } from "react-icons/fa6";
import { IoMdMic } from "react-icons/io";
import { BsFillPinAngleFill } from "react-icons/bs";
import { IoSearch } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";

const Telegram = (props) => {
  return (
    <section className="Telegram_Holder">
      <article className="Telegram_Wrapper">
        <article className="Telegram_Group">
          <div className="Image_Holder">
            <div className="Image_Side">
              <img src={props.img1} alt="" />
            </div>
            <div>
              <h3> {props.h3}</h3>
              <p>{props.p1}</p>
            </div>
          </div>
          <div className="Top_Icon">
            <IoSearch style={{ fontSize: "25px", color: "white" }} />
            <BsThreeDotsVertical style={{ fontSize: "25px", color: "white" }} />
          </div>
        </article>

        <div className="Chat_Section">
          <p className="Date_Section">{props.Date1}</p>

          <p className="Notification_Section">{props.Notify1}</p>

          <p className="Date_Section">{props.Date2}</p>

          <p className="Notification_Section">{props.Notify2}</p>

          <p className="Date_Section">September 29</p>

          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img2} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h4}</h4>
              <p>{props.p2} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time}</small>
              </div>
            </div>
          </section>
          <p className="Date_Section">September 30</p>

          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img89} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h4name}</h4>
              <p>{props.p3} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time1}</small>
              </div>
            </div>
          </section>
          <p className="Notification_Section">{props.Notify5}</p>
          <p className="Notification_Section">{props.Notify6}</p>
          <p className="Date_Section">{props.Date3}</p>

          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img3} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h43}</h4>
              <p>{props.p23} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time3}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img50} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h4name3}</h4>
              <p>{props.p33} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time13}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img4} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h44}</h4>
              <p>{props.p24} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time4}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img51} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h4name4}</h4>
              <p>{props.p34} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time14}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img5} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h45}</h4>
              <p>{props.p25} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time5}</small>
              </div>
            </div>
          </section>
          <p className="Notification_Section">{props.Notify11}</p>
          <p className="Notification_Section">{props.Notify12}</p>

          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img6} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h46}</h4>
              <p>{props.p26} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time6}</small>
              </div>
            </div>
          </section>

          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img7} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h47}</h4>
              <p>{props.p27} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time7}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img8} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h48}</h4>
              <p>{props.p28} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time8}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img9} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h49}</h4>
              <p>{props.p29} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time9}</small>
              </div>
            </div>
          </section>
          <section className="Image_Message">
            <div className="Left_Image">
              <img src={props.img10} alt="" />
            </div>
            <div className="Message_Container">
              <h4>{props.h410}</h4>
              <p>{props.p210} </p>
              <div className="Time_Holder">
                {" "}
                <small>{props.time10}</small>
              </div>
            </div>
          </section>
        </div>
        <div className="Telegram_Foot">
          <div className="Foot_Holder">
            <span>
              <GrAttachment style={{ fontSize: "25px", color: "white" }} />
            </span>
            <p>Message</p>
          </div>
          <div className="Icon_Holder">
            <span>
              {<FaFaceSmile style={{ fontSize: "25px", color: "white" }} />}
            </span>
            <div className="Mic">
              <span>
                <IoMdMic style={{ fontSize: "25px", color: "white" }} />
              </span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Telegram;