import "./css/ChatCard.css";

const ChatCard = (props) => {
  return (
    <div className="chat">
          <div className="chat_image">
              <img src= {props.image} alt="" />
       
      </div>

      <div className="chat_details">
        <h3>{props.name}</h3>
        <p>{props.message}</p>
      </div>

      <div className="chat_right">
        <p className="chat_time">{props.time}</p>

        <span className="unread">
          {props.unread}
        </span>
      </div>
    </div>
  );
};

export default ChatCard;