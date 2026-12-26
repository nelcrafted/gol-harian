import Keeper from "./Keeper.jsx";
import Ball from "./Ball.jsx";

export default function Goal({ shot }) {
  return (
    <div className="field">
      <div className="net" />
      <Keeper shot={shot} />
      <Ball shot={shot} />
    </div>
  );
}
