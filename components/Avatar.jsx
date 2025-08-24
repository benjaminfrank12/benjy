import Image from "next/image";

const Avatar = () => {
  return (
    <div className="absolute bottom-[1px] right-[300px]  w-[250px] h-[250px] rounded-full overflow-hidden border-[6px] border-[#0a1b40] shadow-xl z-10">
      <Image
        src="/avatar.jpg"
        alt="Avatar"
        width={180}
        height={180}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default Avatar;
