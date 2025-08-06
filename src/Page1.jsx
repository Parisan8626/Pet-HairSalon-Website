export default function Page1() {
  return (
    <>
      <div className="bg-[#427AB4] w-[1920px] h-[172px] ">
        <div className="flex flex-row justify-center item-center">
          <img className="w-[88px] h-[104px]  " src="public/dog_logo.png" />
        </div>
        <ul className="text-[23px] text-white font-bold justify-center items-center flex flex-row gap-17 mt-4">
          <li className="">Services</li>
          <li>References</li>
          <li>About us</li>
          <li>Contact</li>
        </ul>
      </div>
      <div className="bg-[#FFAE12] w-[1920px] h-[600px] flex flex-col items-center relative">
        <div className="flex flex-col items-start w-full px-[190px] mt-[100px] z-10">
          <ul className="text-[40px] text-white font-bold mb-4 ml-[40px]">
            <li>Professional care</li>
            <li>to your favorite</li>
          </ul>

          <h2 className="text-[18.7px] text-white font-bold mb-8 ml-[40px]">
            For dogs and cats of all sizes, breeds and coat types
          </h2>

          <button className="text-[18.7px] text-white bg-[#427AB4] rounded-[35px] px-5 py-3 w-fit ml-[100px]">
            booking an appointment
          </button>
        </div>
        <img
          className="absolute bottom-0 right-[100px] w-[1533.6815185546875px] h-auto object-cover z-0"
          src="public/front-view-beautiful-dog-with-copy-space (1).png"
          alt="Dog"
        />
      </div>
      <div className="bg-[#F5F5F5] w-[1920px] h-[696px] flex items-center">
        <img
          className="w-[689px] h-[545px]  ml-50 "
          src="public/daerkbluedoggy.png"
          alt="Dog"
        />
        <div className="flex-col flex justify-center">
          <h1 className="font-bold text-[#427AB4] text-[30.06px] w-[241px] h-[71px] flex items-start justify-center mb-5 ml-65">
            About cosmetics
          </h1>
          <h2 className="text-center text-[#002953] flex justify-center item-start text-[20px] font-bold p-4">
            I am Anita Vincze, the founder and leading dog beautician of
            Beauty-Fur dog cosmetics.
          </h2>
          <h3 className="text-center text-Regular text-[#002953] justify-center item-center  text-[20px] w-[648px] ml-10 p-5">
            For me, a dog is not just a pet, but a family member who deserves a
            well-groomed appearance and professional, humane treatment.
            Accordingly, I have designed my dog grooming service to make
            grooming a pleasant experience for my four-legged guests: I take one
            dog at a time, so I can devote my
          </h3>
          <h3 className="text-center text-[#002953] justify-center item-center text-[20px] w-[648px] mt-3 ml-10">
            full attention to it, and the methods and tools I use also promote
            peaceful cooperation. Thanks to more than 10 years of experience and
            several foreign training courses, owners can be sure that their pets
            are in the best hands with me. We also welcome kittens, bunnies and
            guinea pigs who want to be groomed!
          </h3>
        </div>
      </div>
      <div className="bg-[#F5EFE4] w-[1920px] h-[500px] relative flex items-center justify-center">
        <div
          className="w-[1920px] h-[400px] bg-no-repeat bg-center mt-20"
          style={{
            backgroundImage: "url('public/dark_blue_paws.png')",
            backgroundSize: "100%",
          }}
        >
          <h1 className="flex justify-center mt-[-50px] text-[30.06px] font-bold text-[#427AB4] text-center">
            How is the cosmetic procedure going?
          </h1>
          <ul className="flex flex-row gap-[50px] justify-center item-center mt-10">
            <li className="flex flex-col w-[300px] h-[328px] shadow-[#00000040] text-[23px] text-white bg-[#FFAE12] text-center rounded-[35px] font-Regular">
              <img
                className="w-[121px] h-[138px] flex justify-center flex-col item-center ml-25"
                src="public/WHITE_PAW 1.png"
              />
              <h1 className="font-bold">make a reservation</h1>
              <h2 className="m-5">
                We will agree on a date, and I will assess your ideas in
                advance.
              </h2>
            </li>
            <li className="flex flex-col w-[300px] h-[328px] shadow-[#00000040] text-[23px] text-white bg-[#FFAE12] text-center rounded-[35px]">
              <img
                className="w-[121px] h-[138px] flex justify-center flex-col item-center ml-25"
                src="public/WHITE_PAW 1.png"
              />
              <h1 className="font-bold">Personal consultation</h1>
              <h2 className="m-1 p-2">
                We will discuss live exactly what the owner wants, and I will
                assess the dog's condition.
              </h2>
            </li>
            <li className="flex flex-col w-[300px] h-[328px] shadow-[#00000040] text-[23px] text-white bg-[#FFAE12] text-center rounded-[35px]">
              <img
                className="w-[121px] h-[138px] flex justify-center flex-col item-center ml-25"
                src="public/WHITE_PAW 1.png"
              />
              <h1 className="font-bold">Cosmetics</h1>
              <h2 className="m-2 p-2">
                A hairstyle that best suits the owner's request and the dog will
                be created.
              </h2>
            </li>
            <li className="flex flex-col w-[300px] h-[328px] shadow-[#00000040] text-[23px] text-white bg-[#FFAE12] text-center rounded-[35px]">
              <img
                className="w-[121px] h-[138px] flex justify-center flex-col item-center ml-25"
                src="public/WHITE_PAW 1.png"
              />
              <h1 className="font-bold">Leaving</h1>
              <h2 className="m-0 p-2">
                I provide the owner with home care advice, payment is made, and
                a new appointment is arranged.
              </h2>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-[#F5F5F5] w-[1920px] h-[600px] flex justify-between items-center relative  pl-[200px] pt-[68px]">
        <div className="bg-white w-[306px] h-[411px] rounded-[30px] pt-[60px] px-6 pb-6 relative overflow-visible">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10">
            <img
              className="bg-[#427AB4] w-[121px] h-[121px] rounded-full"
              src="/WHITE_PAW 1.png"
              alt="Mini cosmetics icon"
            />
          </div>

          <h1 className="text-[18px] font-bold text-[#427AB4] pb-5 text-center ml-10 mt-7">
            Mini cosmetics
          </h1>
          <ul className="text-[#002953] pl-5 space-y-1 text-[18px] ml-10">
            <li>● bathing</li>
            <li>● combing / brushing</li>
            <li>● ear plucking</li>
            <li>● claw cutting</li>
            <li>● paw clipping</li>
          </ul>
          <button className="bg-[#FFAE12] text-white w-[194px] h-[56px] rounded-[33px] flex justify-center p-4 font-bold m-5">
            click
          </button>
        </div>
        <div className="bg-white w-[306px] h-[411px] rounded-[30px] pt-[60px] px-6 pb-6 relative overflow-visible">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10">
            <img
              className="bg-[#427AB4] w-[121px] h-[121px] rounded-full"
              src="/WHITE_PAW 1.png"
              alt="Mini cosmetics icon"
            />
          </div>

          <h1 className="text-[18px] font-bold text-[#427AB4] pb-5 text-center mt-7">
            Mini cosmetics
          </h1>
          <ul className="text-[#002953] pl-5 space-y-1 text-[18px]">
            <li>● combing</li>
            <li>● demolition</li>
            <li>● styling (trimming, shearing)</li>
            <li>● ear cleaning</li>
            <li>● claw cutting</li>
            <li>● paw trimming</li>
          </ul>
          <button className="bg-[#FFAE12] text-white w-[194px] h-[56px] rounded-[33px] flex justify-center p-4 font-bold m-5">
            click
          </button>
        </div>

        <img className="mr-70 mt-[-55px]" src="public/yellow.png" />
      </div>
      <div className="bg-[#FFAE12] w-[1920px] h-[600px]">
        <h1 className="text-[30.06px] font-bold text-white flex justify-center pt-10">
          A few pictures of my work
        </h1>
        <ul className="flex flex-row justify-center gap-20 pt-50">
          <li className="mt-25">
            <img src="public/Polygon 1.png" />
          </li>
          <li>
            <img src="public/haircuting-process-small-dog-sits-table-dog-with-professional.png" />
          </li>
          <li>
            <img src="public/washing-process-small-dog-bathroom-dog-washed-by-professional.png" />
          </li>
          <li>
            <img src="public/yorkshire-terrier-getting-procedure-groomer-salon-cropped-photo-little-dog-yorkshire-terrier-puppy-getting-haircut.png" />
          </li>
          <li>
            <img src="public/yorkshire-terrier-getting-procedure-groomer-salon-young-woman-white-tshirt-trimming-little-dog-yorkshire-terrier-puppy-getting-haircut-with-shaving-machine.png" />
          </li>
          <li className="mt-25">
            <img src="public/Polygon 2.png" />
          </li>
        </ul>
      </div>
    </>
  );
}
