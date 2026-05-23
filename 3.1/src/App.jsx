import Comments from "../src/components/comments/Comments.jsx";
const App = () => {
  // const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div>
      {/* <VideoPlayer
        isPlaying={isPlaying}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />
      <button onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? "Pause" : "Play"}
      </button> */}
      {/* <Map /> */}
      {/* <Dialogue /> */}
      <Comments postId="1" />
    </div>
  );
};

export default App;
