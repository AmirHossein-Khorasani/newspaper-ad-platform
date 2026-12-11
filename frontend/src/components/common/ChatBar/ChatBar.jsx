import MainChatBar from "../../../features/ChatBar/MainChatBar";

const ChatBar = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3 group">
      <MainChatBar />
    </div>
  );
};

export default ChatBar;
