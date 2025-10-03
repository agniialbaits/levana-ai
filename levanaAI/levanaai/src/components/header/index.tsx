import Image from "next/image";
export default function HeaderKomponen() {
  return (
    <div className="mb-4">
      <div className="flex justify-center items-center">
        <Image
          src="/ball.png"
          alt=""
          width={240}
          height={240}
          className="rotate-animation"
        />
      </div>
      <h1 className="text-4xl font-bold text-[#447C65] mb-2 mt-[-40px]">
        Hallo!!
      </h1>
      <h2 className="text-3xl font-bold text-[#447C65]">
        Apa Yang Ingin Anda Ketahui?
      </h2>
    </div>
  );
}
