import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Top from "../components/charactersheet/Top";
import Reputation from "../components/charactersheet/Reputation";
import StatusEffects from "../components/charactersheet/StatusEffects";
import MechUpgrades from "../components/charactersheet/MechUpgrades";
import Weapons from "../components/charactersheet/Weapons";
import Mech from "../components/charactersheet/Mech";
import CharacterSkills from "../components/charactersheet/CharacterSkills";
import Inventory from "../components/charactersheet/Inventory";
import Melee from "../components/charactersheet/Melee";
import UseItem from "../components/popup/UseItem";
import ChangeAmmo from "../components/popup/ChangeAmmo";
import ChangeStatusEffect from "../components/popup/ChangeStatusEffect";
import UpdateStructure from "../components/popup/UpdateStructure";
import Shield from "../components/charactersheet/Shield";
import Attack from "../components/popup/Attack";
import { assets } from "../assets/assets";

type CharacterSheetProps = {
  backendUrl: string;
  setBackground: (url: string) => void;
};

const CharacterSheet: React.FC<CharacterSheetProps> = ({
  backendUrl,
  setBackground,
}) => {
  const characterId = useParams();
  const [characterInfo, setCharacterInfo] = useState<any>(null);
  const [action, setAction] = useState("none");

  const originBackgrounds: Record<string, string> = {
    SB: assets.shimizawabg,
    SNC: assets.smithbg,
    RT: assets.raytechbg,
  };

  const getCharacterInfo = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/character/get-character-info`,
        { characterId },
      );

      if (response.data.success) {
        setCharacterInfo(response.data.characterData);
        setBackground(
          originBackgrounds[response.data.characterData.origin] ?? "",
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCharacterInfo();
  }, []);

  useEffect(() => {
    getCharacterInfo();
  }, [action]);

  useEffect(() => {
    return () => setBackground("");
  }, []);

  if (!characterInfo) return <div>Loading...</div>;

  const backgroundImage = originBackgrounds[characterInfo.origin] ?? "";

  return (
    <div
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      }}
    >
      <div className="w-full px-10 py-5" style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}>
        {action != "none" && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-10">
            <div className="bg-white rounded-lg shadow-xl p-6 relative">
              <div className="flex justify-end w-full">
                <button
                  onClick={() => setAction("none")}
                  className="text-gray-500 hover:text-gray-800 cursor-pointer mb-4"
                >
                  ✕
                </button>
              </div>

              {action === "attack" && (
                <Attack
                  gun={characterInfo.gun}
                  backendUrl={backendUrl}
                  characterId={characterId.id ?? ""}
                />
              )}

              {action === "useitem" && (
                <UseItem
                  inventory={characterInfo.inventory}
                  backendUrl={backendUrl}
                  characterId={characterId.id ?? ""}
                  setAction={setAction}
                />
              )}

              {action === "ammo" && (
                <ChangeAmmo
                  gun={characterInfo.gun}
                  backendUrl={backendUrl}
                  characterId={characterId.id ?? ""}
                  setAction={setAction}
                />
              )}

              {action === "structure" && (
                <UpdateStructure
                  structure={characterInfo.structure}
                  mechStructure={characterInfo.mech.structure}
                  hasShield={characterInfo.mech.hasShield}
                  mechShield={characterInfo.mech.shield}
                  backendUrl={backendUrl}
                  characterId={characterId.id ?? ""}
                  setAction={setAction}
                />
              )}

              {action === "status" && (
                <ChangeStatusEffect
                  backendUrl={backendUrl}
                  characterId={characterId.id ?? ""}
                  setAction={setAction}
                  status={characterInfo.status_effects}
                />
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row justify-center gap-1 lg:gap-10 mt-5 mb-10">
          <button
            onClick={() => setAction("attack")}
            className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          >
            Attack
          </button>
          <button
            onClick={() => setAction("useitem")}
            className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          >
            Use Item
          </button>
          <button
            onClick={() => setAction("structure")}
            className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          >
            Update Structure
          </button>
          <button
            onClick={() => setAction("ammo")}
            className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          >
            Load / Change Ammo
          </button>
          <button
            onClick={() => setAction("status")}
            className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          >
            Add / Remove Status Effect
          </button>
        </div>
        <Top
          name={characterInfo.name}
          alive={characterInfo.alive}
          level={characterInfo.level}
          stats={characterInfo.stats}
          xp={characterInfo.xp}
          gs={characterInfo.gs}
          origin={characterInfo.origin}
          alignment={characterInfo.alignment}
        />
        <div id="shield">
          {characterInfo.mech.hasShield &&
            characterInfo.structure.shield > 0 && (
              <Shield
                mechShield={characterInfo.mech.shield}
                shield={characterInfo.structure.shield}
              />
            )}
        </div>
        <div id="mech" className="py-10 2xl:grid 2xl:grid-cols-[5fr_2fr] gap-10">
          <Mech mech={characterInfo.mech} structure={characterInfo.structure} />
          <div className="flex flex-col gap-10 mt-5 2xl:mt-0">
            <Inventory inventory={characterInfo.inventory} />
            <StatusEffects status_effects={characterInfo.status_effects} />
          </div>
        </div>

        <div className="2xl:grid 2xl:grid-cols-[3fr_6fr] gap-10">
          <section id="left" className="flex flex-col gap-10">
            <MechUpgrades mechUpgrades={characterInfo.mechUpgrades} />
            <CharacterSkills characterSkills={characterInfo.skills} />
          </section>
          <section id="right" className="flex flex-col gap-10">
            <Weapons gun={characterInfo.gun} />
            <Melee melee={characterInfo.melee} />
          </section>
        </div>

        <hr className="my-10"></hr>
        <hr className="my-10"></hr>

        <Top
          name={characterInfo.name}
          alive={characterInfo.alive}
          level={characterInfo.level}
          stats={characterInfo.stats}
          xp={characterInfo.xp}
          gs={characterInfo.gs}
          origin={characterInfo.origin}
          alignment={characterInfo.alignment}
        />
        <div className="flex flex-col 2xl:grid 2xl:grid-cols-[2fr_4fr_4fr] gap-10 mt-10">
          <Reputation reputation={characterInfo.reputation} />
          <CharacterSkills characterSkills={characterInfo.skills} />
          <Inventory inventory={characterInfo.inventory} />
        </div>
      </div>
    </div>
  );
};

export default CharacterSheet;
