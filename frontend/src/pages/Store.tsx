import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";

type StoreProps = {
  backendUrl: string;
  token: string;
};

type CharacterInfo = {
  gs: number;
};

const Store: React.FC<StoreProps> = ({ backendUrl, token }) => {
  type TokenPayload = {
    userId: string;
    username: string;
  };

  type Characters = {
    _id: string;
    name: string;
  };

  const decoded = jwtDecode<TokenPayload>(token);
  const userId = decoded.userId;

  const [characterList, setCharacterList] = useState<Characters[]>([]);
  const [chosenCharacter, setChosenCharacter] = useState("");
  const [characterInfo, setCharacterInfo] = useState<CharacterInfo>();

  const [category, setCategory] = useState("none")

  const getCharacterList = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/character/usercharacters`,
        { userId },
      );

      if (response.data.success) {
        setCharacterList(response.data.characters);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getCharacterInfo = async () => {
    try {
      console.log(chosenCharacter);

      const response = await axios.post(
        `${backendUrl}/api/character/get-character-info`,
        { characterId: { id: chosenCharacter } },
      );

      if (response.data.success) {
        setCharacterInfo(response.data.characterData);
        console.log(response.data.characterData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCharacterList();
  }, []);

  useEffect(() => {
    if (!chosenCharacter) return;
    getCharacterInfo();
  }, [chosenCharacter]);

  const shortenNumber = (num: number): string => {
    if (num >= 1_000_000) {
      const val = num / 1_000_000;
      return `${parseFloat(val.toFixed(3))}M`;
    }
    if (num >= 1_000) {
      const val = num / 1_000;
      return `${parseFloat(val.toFixed(3))}K`;
    }
    return num.toString();
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-5">Shop</h1>
      <div className="grid grid-cols-[1fr_3fr]">
        <div>
          <h2 className="text-2xl font-bold">Pick character:</h2>
          <select
            onChange={(e) => setChosenCharacter(e.target.value)}
            className="border-2 border-black block py-2 px-4 rounded-md text-sm"
          >
            {characterList.length > 1 ? (
              <option value={"none"}>Pick Character</option>
            ) : null}

            {characterList.map((character, index) => (
              <option key={index} value={character._id}>
                {character.name}
              </option>
            ))}
          </select>
        </div>

        {chosenCharacter != "none" && characterInfo != null ? (
          <div>
            <h2 className="text-2xl font-bold">
              Available Funds: {shortenNumber(characterInfo.gs)} GS
            </h2>
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="flex flex-col justify-center items-center my-10">
        <hr className=" w-[80%]" />
      </div>

      {chosenCharacter != "none" && characterInfo != null ? (
        <>
          <div className="flex flex-col gap-5 justify-center items-center">
            <p className="text-lg font-bold mb-2">
              What do you want to shop for?
            </p>
            <div className="flex gap-5 justify-center">
              <div
                onClick={() => setCategory("gun")}
                className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${category === "gun" && "bg-slate-300"} `}
              >
                <p>Guns</p>
              </div>
              <div
                onClick={() => setCategory("melee")}
                className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${category === "melee" && "bg-slate-300"} `}
              >
                <p>Melee Weapons</p>
              </div>
              <div
                onClick={() => setCategory("ammo")}
                className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${category === "ammo" && "bg-slate-300"} `}
              >
                <p>Ammo</p>
              </div>
              <div
                onClick={() => setCategory("consumable")}
                className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${category === "consumable" && "bg-slate-300"} `}
              >
                <p>Consumables</p>
              </div>
            </div>
          </div>
          <div>
            
          </div>
        </>
      ) : null}
    </div>
  );
};

export default Store;
