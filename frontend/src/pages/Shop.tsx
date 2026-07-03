import axios from "axios";
import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { jwtDecode } from "jwt-decode";
import Weapons from "../components/charactersheet/Weapons";
import Melee from "../components/charactersheet/Melee";
import Inventory from "../components/charactersheet/Inventory";

type ShopProps = {
  backendUrl: string;
  token: string;
};

type CharacterInfo = {
  gs: number;
  gun: {
    gunId: {
      name: string;
      nickname: string;
      range_min: number;
      range_max: number;
      shots: number | string;
      effects: {
        type: string;
        modifier: number;
        positive: boolean;
      }[];
      type: string;
      subtype: string;
      keywords: string[];
      description: string;
    };
    ammo: CharacterAmmo[];
    equipped: boolean;
  }[];
  melee: {
    name: string;
    ws: number;
    attacks: Attack[];
    damage_type: Damage_type[];
    damage: Damage[];
    special_rules: string;
  }[];
  inventory: {
    itemId: {
      name: string;
      effects: string[];
      risky: boolean;
    };
    amount: number;
  }[];
};

type Attack = {
  condition: string;
  number: number;
};

type Damage_type = {
  type: string;
  strength: string | number;
  condition: string;
};

type Damage = {
  condition: string;
  number: number | string;
};

type CharacterAmmo = {
  ammoId: {
    name: string;
    damage_type: string;
    strength: number;
    damage: number;
    special_effects: string;
  };
  amount: number;
  selected: boolean;
};

type Effect = {
  type: string;
  positive: boolean;
  modifier: number;
};

type Gun = {
  name: string;
  nickname: string;
  range_min: number;
  range_max: number;
  shots: number;
  effects: Effect[];
  type: string;
  subtype: string;
  keywords: string[];
  description: string;
  price: number;
};

type MeleeWeapon = {
  name: string;
  ws: number;
  attacks: {
    condition: string;
    number: number;
  }[];
  damage_type: {
    type: string;
    strength: number;
    condition: string;
  }[];
  damage: {
    condition: string;
    number: number;
  }[];
  special_rules: string;
  price: number;
};

type Ammo = {
  name: string;
  weapon: string;
  damage_type: string;
  strength: number;
  damage: number;
  special_effects: string;
  price: number;
};

type Consumable = {
  name: string;
  risky: boolean;
  effects: string[];
  price: number;
};

type ShoppingCart = {
  cartItems: CartItem[];
  amount: number;
};

type CartItem = {
  id: string;
  price: number;
  amount: number;
};

const Shop: React.FC<ShopProps> = ({ backendUrl, token }) => {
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

  const [gun, setGun] = useState(false);
  const [melee, setMelee] = useState(false);
  const [ammo, setAmmo] = useState(false);
  const [consumable, setConsumable] = useState(false);

  const [gunList, setGunList] = useState<Gun[]>([]);
  const [meleeList, setMeleeList] = useState<MeleeWeapon[]>([]);
  const [ammoList, setAmmoList] = useState<Ammo[]>([]);
  const [consumableList, setConsumableList] = useState<Consumable[]>([]);

  const [shoppingCart, setShoppingCart] = useState<ShoppingCart>();
  const [priceTotal, setPriceTotal] = useState(0);

  const [showInventory, setShowInventory] = useState(false);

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

  const getGunList = async () => {
    const response = await axios.get(`${backendUrl}/api/shop/gun`);
    if (response.data.success) {
      setGunList(response.data.guns || []);
    }
  };

  const getMeleeList = async () => {
    const response = await axios.get(`${backendUrl}/api/shop/melee`);
    if (response.data.success) {
      setMeleeList(response.data.melee || []);
    }
  };

  const getAmmoList = async () => {
    const response = await axios.get(`${backendUrl}/api/shop/ammo`);
    if (response.data.success) {
      setAmmoList(response.data.ammo || []);
    }
  };

  const getConsumableList = async () => {
    const response = await axios.get(`${backendUrl}/api/shop/consumable`);
    if (response.data.success) {
      setConsumableList(response.data.consumables || []);
    }
  };

  const addToCart = (id: string, price: number) => {
    setShoppingCart((prev) => {
      const existing = prev?.cartItems ?? [];
      const found = existing.find((i) => i.id === id);
      const next = found
        ? existing.map((i) =>
            i.id === id ? { ...i, amount: i.amount + 1 } : i,
          )
        : [...existing, { id, price, amount: 1 }];
      return {
        cartItems: next,
        amount: next.reduce((s, i) => s + i.amount, 0),
      };
    });
    setPriceTotal((prev) => prev + price);
  };

  /* const removeFromCart = (id: string, price: number) => {
    setShoppingCart((prev) => {
      if (!prev) return prev;
      const found = prev.cartItems.find((i) => i.id === id);
      if (!found) return prev;
      const next =
        found.amount === 1
          ? prev.cartItems.filter((i) => i.id !== id)
          : prev.cartItems.map((i) =>
              i.id === id ? { ...i, amount: i.amount - 1 } : i,
            );
      return {
        cartItems: next,
        amount: next.reduce((s, i) => s + i.amount, 0),
      };
    });
    setPriceTotal((prev) => Math.max(0, prev - price));
  }; */

  useEffect(() => {
    if (!gun) return;
    getGunList();
  }, [gun]);

  useEffect(() => {
    if (!melee) return;
    getMeleeList();
  }, [melee]);

  useEffect(() => {
    if (!ammo) return;
    getAmmoList();
  }, [ammo]);

  useEffect(() => {
    if (!consumable) return;
    getConsumableList();
  }, [consumable]);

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
      <div className="mb-10 grid grid-cols-[1fr_3fr]">
        <div>
          <h2 className="text-2xl font-bold">Pick character:</h2>
          <select
            onChange={(e) => setChosenCharacter(e.target.value)}
            className="border-2 border-black block py-2 px-4 rounded-md text-sm"
          >
            {characterList.length > 1 ? <option>Pick Character</option> : null}

            {characterList.map((character, index) => (
              <option key={index} value={character._id}>
                {character.name}
              </option>
            ))}
          </select>
        </div>

        {chosenCharacter != "" && characterInfo != null ? (
          <div>
            <h2 className="text-2xl font-bold">
              Available Funds: {shortenNumber(characterInfo.gs)} GS
            </h2>

            <h2 className="text-xl font-bold mt-5">Inventory:</h2>
            <button
              onClick={() => setShowInventory(!showInventory)}
              className="py-2 px-4 rounded-md text-white bg-black cursor-pointer mt-2"
            >
              Show / Hide Inventory
            </button>

            {showInventory && (
              <div>
                <Weapons gun={characterInfo.gun} />
                <Melee melee={characterInfo.melee} />
                <Inventory inventory={characterInfo.inventory} />
              </div>
            )}
          </div>
        ) : (
          ""
        )}
      </div>

      <div>
        <p className="text-lg font-bold mb-2">What do you want to shop for?</p>
        <div>
          <div className="flex gap-5">
            <div
              onClick={() => setGun(!gun)}
              className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${gun && "bg-slate-300"} `}
            >
              <p>Guns</p>
            </div>
            <div
              onClick={() => setMelee(!melee)}
              className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${melee && "bg-slate-300"} `}
            >
              <p>Melee Weapons</p>
            </div>
            <div
              onClick={() => setAmmo(!ammo)}
              className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${ammo && "bg-slate-300"} `}
            >
              <p>Ammo</p>
            </div>
            <div
              onClick={() => setConsumable(!consumable)}
              className={`flex flex-col gap-2 items-center border-2 border-black py-3 px-3 rounded-md w-35 cursor-pointer ${consumable && "bg-slate-300"} `}
            >
              <p>Consumables</p>
            </div>
          </div>
        </div>
      </div>

      {gun && (
        <>
          <h2 className="text-2xl font-bold mb-2 mt-10">Guns:</h2>
          <div className="gun">
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2">
              {gunList.map((gun, index) => (
                <li
                  className="border-2 border-black rounded-md py-2 px-4 w-full flex flex-col justify-center items-center group relative"
                  key={index}
                >
                  <p className="text-xl">
                    {gun.name} |{" "}
                    <span className="font-bold">{gun.nickname}</span>
                  </p>
                  <p>
                    ({gun.range_min}' - {gun.range_max}') | {gun.shots} shot
                    {gun.shots === 1 ? "" : "s"}{" "}
                    {gun.effects.length > 0 && "| "}
                    {gun.effects.map((effect, effectIndex) => (
                      <span key={effectIndex}>
                        {effect.type} {effect.positive ? "+" : "-"}
                        {effect.modifier}
                        {effectIndex > 0 && " "}
                      </span>
                    ))}
                  </p>
                  <div className="absolute bottom-full left-0 mb-2 px-2 py-1 bg-gray-800 text-white text-lg rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-9999 w-100 min-w-100 flex flex-col gap-2">
                    <p className="text-xl">
                      {gun.type} | {gun.subtype}
                    </p>
                    <p className="text-lg">
                      {gun.keywords.map((keyword, keywordIndex) => (
                        <span key={keywordIndex}>
                          {keywordIndex > 0 && " - "}[ {keyword} ]
                        </span>
                      ))}
                    </p>
                    <p className="text-sm">{gun.description}</p>
                  </div>
                  <p className="text-2xl font-bold">
                    Price: {shortenNumber(gun.price)} GS
                  </p>
                  <button onClick={() => addToCart(gun.name, gun.price)} className="py-2 px-4 rounded-md text-white bg-black cursor-pointer mt-2">
                    Add To Cart
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {melee && (
        <>
          <h2 className="text-2xl font-bold mb-2 mt-10">Melee Weapons:</h2>
          <div className="melee">
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2">
              {meleeList.map((melee, index) => (
                <li key={index} className="flex gap-5 w-full ">
                  <div className="border-2 border-black rounded-md py-2 px-4 w-full flex flex-col justify-center items-center group relative">
                    <p className="text-xl">{melee.name}</p>
                    <p className="text-lg">
                      WS: {melee.ws} | Attacks:{" "}
                      {melee.attacks.map((attack, index) => (
                        <span key={index}>
                          {attack.condition === "none" ? "" : attack.condition}{" "}
                          {attack.number} {index > 0 && " - "}
                        </span>
                      ))}
                    </p>
                    <div className="flex gap-2">
                      <p className="font-bold">Damage Type:</p>
                      {melee.damage_type.map((type, index) => (
                        <p key={index}>
                          {type.type} - Strength: {type.strength}
                          {type.condition != "none"
                            ? ` | ${type.condition}`
                            : ""}
                        </p>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <p className="font-bold">Damage:</p>
                      {melee.damage.map((damage, index) => (
                        <p key={index}>
                          {damage.condition != "none"
                            ? `${damage.condition} | `
                            : ""}
                          {damage.number}
                        </p>
                      ))}
                    </div>

                    {melee.special_rules != "" &&
                    melee.special_rules != "none" ? (
                      <p className="text-sm mt-2">{melee.special_rules}</p>
                    ) : (
                      ""
                    )}

                    <p className="text-2xl font-bold">
                      Price: {shortenNumber(melee.price)} GS
                    </p>
                    <button onClick={() => addToCart(melee.name, melee.price)} className="py-2 px-4 rounded-md text-white bg-black cursor-pointer mt-2">
                      Add To Cart
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {ammo && (
        <>
          <h2 className="text-2xl font-bold mb-2 mt-10">Ammo:</h2>
          <div className="ammo">
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2">
              {ammoList.map((ammo, index) => (
                <li
                  className="border-2 border-black rounded-md py-2 px-4 w-full flex flex-col justify-center items-center group relative"
                  key={index}
                >
                  <p className="text-xl">
                    {ammo.name} | {ammo.weapon}
                  </p>
                  <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-800 text-white text-lg rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-9999 w-100 min-w-100 flex flex-col gap-2">
                    <p className="text-xl">
                      {ammo.damage_type} | Strength: {ammo.strength} | Damage:{" "}
                      {ammo.damage}
                    </p>
                    {ammo.special_effects != "none" && (
                      <p>{ammo.special_effects}</p>
                    )}
                  </div>
                  <p className="text-2xl font-bold">
                    Price: {shortenNumber(ammo.price)} GS
                  </p>
                  <button onClick={() => addToCart(ammo.name, ammo.price)} className="py-2 px-4 rounded-md text-white bg-black cursor-pointer mt-2">
                    Add To Cart
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {consumable && (
        <>
          <h2 className="text-2xl font-bold mb-2 mt-10">Consumables:</h2>
          <div className="consumables">
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2">
              {consumableList.map((item, index) => (
                <li
                  key={index}
                  className="border-2 border-black rounded-md py-2 px-4 w-full flex flex-col justify-center items-center group relative"
                >
                  <p>
                    {item.name}{" "}
                    {item.risky === true && (
                      <span className="font-bold">(RISKY)</span>
                    )}
                  </p>

                  <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-800 text-white text-md rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-9999 w-150 min-w-150">
                    {item.effects.map((effect, index) => (
                      <p key={index}>{effect}</p>
                    ))}
                  </div>
                  <p className="text-2xl font-bold">
                    Price: {shortenNumber(item.price)} GS
                  </p>
                  <button onClick={() => addToCart(item.name, item.price)} className="py-2 px-4 rounded-md text-white bg-black cursor-pointer mt-2">
                    Add To Cart
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <div className="h-25"></div>

      <div
        id="shoppingcart"
        className="fixed bottom-4 right-4 bg-black rounded-md p-4 shadow-lg z-50 min-w-60 flex flex-col gap-2 items-center justify-center"
      >
        <div className="flex gap-2 items-center justify-center">
          <img width={30} src={assets.cart} />
          <p className="text-white">
            Items: {shoppingCart?.amount || 0} | Price:{" "}
            {shortenNumber(priceTotal)} GS
          </p>
        </div>
        <button className="bg-white rounded-md text-black text-sm py-1 px-3 cursor-pointer">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Shop;
