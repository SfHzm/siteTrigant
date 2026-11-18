import {
  Accessibility,
  MirrorRound,
  ShowerHead,
  StretchHorizontal,
  SunSnowIcon,
  Trees,
} from "lucide-react";

export default function Hebergements() {
  // Taille des icônes d'hébergement : 35px mobile, 28px entre md et lg, 35px dès lg
  const iconHebergement =
    "w-[35px] h-[35px] md:w-7 md:h-7 lg:w-[35px] lg:h-[35px]";

  const comoditiesHebergement = [
    {
      name: "Salle de bain privative",
      icon: <ShowerHead stroke="#ccac60" className={iconHebergement} />,
    },
    {
      name: "Produits de beauté Nuxe",
      icon: <MirrorRound stroke="#ccac60" className={iconHebergement} />,
    },
    {
      name: "Serviettes",
      icon: <StretchHorizontal stroke="#ccac60" className={iconHebergement} />,
    },
    {
      name: "Sèche-cheveux",
      icon: (
        <img src={"/decorations/hairdryer.svg"} alt="Sèche-cheveux" className={iconHebergement} />
      ),
    },
    {
      name: "Climatisation réversible",
      icon: <SunSnowIcon stroke="#ccac60" className={iconHebergement} />,
    },
  ];

  const othersComoditiesHebergement = [
    {
      name: "3 chambres avec terrasse \n vue sur le parc et les vignes",
      icon: <Trees stroke="#808080" className={iconHebergement} />,
    },
    {
      name: "1 chambre accès PMR",
      icon: <Accessibility stroke="#808080" className={iconHebergement} />,
    },
  ];

  return (
    <div className="flex flex-col w-[90vw] mx-auto gap-6 md:gap-8 mt-[var(--space-big)] md:mt-[var(--space-big-md)]">
      <h1 className="title">Nos Hébergements</h1>
      <div className="text-center flex flex-col md:flex-row justify-center items-center mx-auto w-[90vw] md:w-[85vw] gap-6 md:gap-6 lg:gap-20">
        <img
          src={"/images/hebergements.webp"}
          alt="Nos hébergements"
          className="w-full md:w-[52%] lg:w-[40%] shrink-0 h-auto"
        />
        <div className="flex flex-col gap-4 md:gap-4 lg:gap-6 w-full md:w-auto md:flex-1 md:min-w-0 lg:flex-none">
          <h3 className="font-artemisia-bold text-xl md:text-2xl lg:text-3xl lg:text-center md:text-left text-text">
            8 chambres
          </h3>
          <ul className="flex flex-col text-text text-left text-base md:text-lg lg:text-2xl font-artemisia gap-y-3 md:gap-y-3 lg:gap-y-4 md:mt-0 lg:mt-[2vh] list-none">
            {comoditiesHebergement.map((option, index) => (
              <li className="flex items-center gap-3" key={index}>
                <span className="shrink-0">{option.icon}</span>
                <span>{option.name}</span>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col text-text text-left text-base md:text-lg lg:text-2xl font-artemisia gap-y-3 md:gap-y-3 lg:gap-y-4 md:mt-0 lg:mt-[2vh] list-none">
            {othersComoditiesHebergement.map((option, index) => (
              <li className="flex items-center gap-3" key={index}>
                <span className="shrink-0">{option.icon}</span>
                <span className="whitespace-pre-line">{option.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
