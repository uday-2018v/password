import { useState, useCallback, useEffect ,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [specialChar, setSpecialChar] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null) ;
  const copyToClipboard = useCallback(() => {
    passwordRef.current.select();
 
    window.navigator.clipboard.writeText(password)}, [password]);
     
  

  const generatePassword = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (number) chars += "0123456789";
    if (specialChar) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let pass = "";

    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(pass);
  }, [length, number, specialChar]);

  useEffect(() => {
    generatePassword();
  }, [length, number, specialChar, generatePassword]);

  return (
    <>
      <div className="w-full h-[40px] relative rounded-2xl flex p-1 border-2 border-blue-200">
        <input
          type="text"
          className="border-2 border-blue-50 outline-none w-full p-1"
          value={password}
          readOnly
          placeholder="password"
          ref={passwordRef}
        />
        <button className="absolute right-1 top-1 bg-blue-500 text-white px-2 rounded-lg" onClick={copyToClipboard}>
          Copy
        </button>
      </div>

      <div className="mt-2 flex flex-row gap-4">
        <div>
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength((e.target.value))}
          />
          <span> length ({length})</span>
        </div>

        <div>
          <input
            type="checkbox"
            checked={number}
            onChange={() => setNumber((prev) => !prev)}
          />
          <span> Number </span>
        </div>

        <div>
          <input
            type="checkbox"
            checked={specialChar}
            onChange={() => setSpecialChar((prev) => !prev)}
          />
          <span> Special Character</span>
        </div>
      </div>
    </>
  );
}

export default App;
