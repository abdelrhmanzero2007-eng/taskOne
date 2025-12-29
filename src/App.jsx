import ComponentText from "./components/componentText";
import ComponentImg from "./components/componentImg";

export default function App() {
  let flex = "items-center justify-center flex bg-darkBlue1 ";

  return (
    <div className={`h-dvh w-full ${flex}`}>
      <div className={`${flex} content w-282 h-110.5 bg-darkBlue2`}>
        <ComponentText />

        <ComponentImg />
      </div>
    </div>
  );
}
