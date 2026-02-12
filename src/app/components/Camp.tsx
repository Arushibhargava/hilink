import Image from "next/image";
const PEOPLE_URL = [
  '/person-1.png',
  '/person-2.png',
  '/person-3.png',
  '/person-4.png',
];

interface CampProps{
  backgroundImage:string;
  title:string;
  subtitle:string;
  peopleJoined:string;
}
const CampSite=({backgroundImage,title,subtitle,peopleJoined}:CampProps)=>{
  return (
    <div className={`h-full w-full min-w-[900px] bg-cover  ${backgroundImage} lg:rounded-r-5xl 2xl:rounded-5xl`}>
     <div className="px-6 pt-6 flex flex-col gap-[190px] lg:gap-[380px] items-start justify-between lg:gap-170">
      <div className="flexCenter gap-2">
        <div className="rounded-full bg-green-50 p-4">
          <Image src="/folded-map.svg" alt="map" width={28} height={28}/>
        </div>
        <div className="text-white flex flex-col gap-1">
          <h4 className="bold-18">{title}</h4>
          <p className="regular-14">{subtitle}</p>
        </div>
      </div>
      <div className="flexCenter gap-6">
        <span className="flex -space-x-4 overflow-hidden">
          {PEOPLE_URL.map((url)=>(
            <Image className="inline-block h-10 w-10 rounded-full" src={url} key={url} alt="person" width={52} height={52}/>
          ))}
        </span>
        <p className="text-white bold-16 md:bold-20">{peopleJoined}</p>
      </div>

     </div>
    </div>
  )
}
const Camp = () => {
  return (
    <section className=" flex flex-col py-10 2xl:max-container">
      <div className="hide-scrollbar lg:px-5 h-[340px] flex  w-full overflow-x-auto lg:h-[3800px] xl:h-[560px] items-start justify-start gap-8">
        <CampSite backgroundImage="bg-bg-img-1" title="Putuk Truno Camp" subtitle="Prigen,Pasuruan" peopleJoined="50+ Joined" />
        <CampSite backgroundImage="bg-bg-img-2" title="Mountain View Camp" subtitle="Somewhere in the Wilderness" peopleJoined="50+ Joined"/>
      </div>
      <div className="flexEnd mt-10 lg:-mt-[200px] mr-6">
        <div className="bg-green-50 p-8 xl:p-10 rounded-3xl md:max-w-[600px] lg:max-w-[600px] xl:max-w-[454px] flex flex-col gap-5 ">
          <h2 className="regular-24 xl:text-5xl font-sans xl:leading-[1.2] text-white"><strong>Feeling Lost </strong>And Not Knowing The Way?</h2>
          <p className="text-white">Starting from the anxiety of the climibers when visiting a new climbing locayion,the possibility of getting lost is very large . That's why we are here for those of you who want to start an adventure </p>
        </div>
      </div>
    </section>
  )
}

export default Camp
