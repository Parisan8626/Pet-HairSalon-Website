export default function Page2() {
  return (
    <>
      <div className="bg-[#F5EFE4] w-[1920px] h-[600px] flex items-center">
        <div className="w-1/2 pl-[50px]">
          <img
            src="public/bluedoggy.png"
            alt="Dog"
            className="w-full h-auto max-w-[600px]"
          />
        </div>
        <div className="w-1/2 pr-[100px]">
          <h1 className="text-[#427AB4] text-[30.06px] font-bold mb-[30px]">
            Cosmetics
          </h1>
          <ul className="text-[20px] font-medium space-y-[15px]">
            <li>
              • We can only accept healthy, vaccinated puppies in our salon.
            </li>
            <li>
              • For the first cosmetic visit, the puppy must be at least 3
              months old and have received the full puppy vaccination series.
            </li>
            <li>
              • If your dog is aggressive or fearful, please let us know in
              advance!
            </li>
            <li>• Sensitivity or skin disease must be reported in advance!</li>
            <li>• I can only accept guests who have registered in advance.</li>
            <li>
              • The last option can't be copied, so I'll say it myself, I'm very
              tired.
            </li>
          </ul>
        </div>
      </div>
      <section class="bg-white py-12 px-4 w-[1920px] h-[600px] mt-50">
        <h2 class="text-2xl font-bold text-blue-800 text-center mb-10">
          Cosmetics in numbers
        </h2>

        <div class="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto">
          <div class="flex flex-col items-center text-center w-40">
            <img src="public/002-dog.png" class="w-[100px] h-[100px] mb-2" />
            <p class="text-xl font-bold text-yellow-500">6000+</p>
            <p class="text-yellow-500 font-semibold">New hairstyle</p>
          </div>

          <div class="flex flex-col items-center text-center w-40">
            <img
              src="public/004-scissors.png"
              class="w-[100px] h-[100px] mb-2"
            />
            <p class="text-xl font-bold text-yellow-500">300+</p>
            <p class="text-yellow-500 font-semibold">A regular guest</p>
          </div>

          <div class="flex flex-col items-center text-center w-40">
            <img src="public/001-expert.png" class="w-[100px] h-[100px] mb-2" />
            <p class="text-xl font-bold text-yellow-500">10 years</p>
            <p class="text-yellow-500 font-semibold">Experience</p>
          </div>

          <div class="flex flex-col items-center text-center w-40">
            <img
              src="public/005-knowledge.png"
              class="w-[100px] h-[100px] mb-2"
            />
            <p class="text-xl font-bold text-yellow-500">6</p>
            <p class="text-yellow-500 font-semibold">Continuing education</p>
          </div>
        </div>
      </section>
      <div
        className="bg-[#F5EFE4] w-[1920px] h-[600px] bg-no-repeat bg-center bg-cover py-20 px-4"
        style={{
          backgroundImage: "url('/Mask group (3).png')",
          backgroundSize: "cover",
        }}
      >
        <section className="relative max-w-7xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-[#427AB4] mb-12">
            Feedback from satisfied owners
          </h2>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="relative bg-blue-200 rounded-2xl p-6 pt-16 w-full max-w-sm text-center shadow-md">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                <img
                  src="/adorable-little-dog-with-his-owner.png"
                  className="w-[100px] h-[100px] rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <h3 className="text-lg font-bold text-white">Marcell Szekeres</h3>
              <p className="text-sm font-bold text-white mb-4">(Málna gazdi)</p>
              <p className="text-sm text-[#002953] leading-relaxed">
                “I have been going to Anita's with Málna for five years, and we
                are both completely satisfied. Málna used to find beauty
                treatments stressful, but she always comes to Beauty-Furbe with
                joy.”
              </p>
            </div>

            <div className="relative bg-blue-200 rounded-2xl p-6 pt-16 w-full max-w-sm text-center shadow-md">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                <img
                  src="/young-woman-with-her-pets.png"
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <h3 className="text-lg font-bold text-white">Emese Antal</h3>
              <p className="text-sm font-bold text-white mb-4">(Mansi gazdi)</p>
              <p className="text-sm text-[#002953] leading-relaxed">
                “The girls are characterized by expertise, endless patience and
                empathy. Mansi loves going to Orsi, and her hair is always
                wonderful. We are especially glad that Anita and Orsi also
                provide her with health and care tips.”
              </p>
            </div>

            <div className="relative bg-blue-200 rounded-2xl p-6 pt-16 w-full max-w-sm text-center shadow-md">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                <img
                  src="/close-up-woman-hugging-her-pet-dog.png"
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <h3 className="text-lg font-bold text-white">Judit Kocsis</h3>
              <p className="text-sm font-bold text-white mb-4">
                (Bosco's boss)
              </p>
              <p className="text-sm text-[#002953] leading-relaxed">
                “Beauty-Fur is a very cozy, pleasant place, I finally feel that
                Bosco is in the best possible hands. We go with a pass, because
                that way my puppy is always well-groomed and fragrant.”
              </p>
            </div>
          </div>
        </section>
      </div>
      <section className="flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-16 bg-white  w-[1920px] h-[600px]">
        <div>
          <img src="public/beautiful-pet-portrait-dog 1.png" />
        </div>
        <div className="bg-[#B2CDEF] rounded-2xl shadow-lg p-8 w-full max-w-xl">
          <h2 className="text-center text-lg md:text-xl font-bold text-[#0C4178] mb-2">
            Log in!
          </h2>
          <p className="text-center text-sm text-[#427AB4]">
            The fastest way to register is by phone at the following number:
            <br />
            <span className="font-semibold">+36 20 780 0234</span>
            <br />
            If you have any questions, write an email!
          </p>
          <form className="mt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Last name"
                className="px-4 py-2 rounded-[30px] bg-[#F5EFE466] text-sm"
              />
              <input
                type="text"
                placeholder="First name"
                className="px-4 py-2 rounded-[30px] bg-[#F5EFE466]  text-sm"
              />
              <input
                type="email"
                placeholder="E-mail"
                className="px-4 py-2 rounded-[30px] bg-[#F5EFE466] text-sm"
              />
              <input
                type="tel"
                placeholder="Phone number"
                className="px-4 py-2 rounded-[30px]  bg-[#F5EFE466] text-sm"
              />
            </div>

            <textarea
              placeholder="Message"
              rows="4"
              className="w-full px-4 py-2 rounded-[30px] bg-[#F5EFE466] text-sm"
            ></textarea>

            <div className="text-center">
              <button
                type="submit"
                className="mt-4 px-8 py-2 rounded-[33px] bg-yellow-400 hover:bg-yellow-500 text-white font-semibold shadow-md transition"
              >
                Sending
              </button>
            </div>
          </form>
        </div>
      </section>
      <footer className="bg-[#427AB4] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="flex-1 text-center md:text-left">
            <img
              src="public/dog_logo.png"
              className="mx-auto md:mx-0 w-[170px] h-[170px] mb-2"
            />
            <h3 className="text-lg font-bold">Beauty-Fur</h3>
            <p className="text-sm">Dog cosmetics</p>
            <p className="mt-2 text-sm leading-relaxed">
              Beauty-fur dog cosmetics, pampering for dogs and cats of all
              sizes, breeds, and hair types.
            </p>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2 text-[20px] font-bold">
            <h4 className="font-bold">Availability</h4>
            <p className="text-sm">1144 Budapest Konrad Street 8.</p>
            <p className="text-sm">info@beautyfur.hu</p>
            <p className="text-sm">+36 20 780 0234</p>
            <h4 className="font-bold mt-4">Opening hours</h4>
            <p className="text-sm">H-P: 9:00-16:00</p>
            <p className="text-sm">Sz: 9:00-14:00</p>
            <p className="text-sm">A: CLOSED</p>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2 text-[20px]">
            <h4 className="font-bold text-[20px]">Pages</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  References
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <h4 className="font-bold">Follow us</h4>
            <div className="flex justify-center md:justify-start gap-4">
              <img
                src="public/002-instagram.png"
                className="w-[60px] h-[60px]"
              />
              <img src="public/004-youtube.png" className="w-[60px] h-[60px]" />
              <img src="public/001-tiktok.png" className="w-[60px] h-[60px]" />
              <img
                src="public/003-facebook.png"
                className="w-[60px] h-[60px]"
              />
            </div>

            <div className="mt-4">
              <h4 className="font-bold mb-2">Subscribe!</h4>
              <form className="flex flex-col sm:flex-row items-center gap-2">
                <input
                  type="email"
                  placeholder="E-mail cím"
                  className="px-4 py-2 rounded-full bg-[#F5EFE466] w-[272px] h-[38px] text-gray-700 text-sm focus:outline-none w-full sm:w-auto text-center flex flex-center justify-center flex-col"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 text-white font-bold px-6 py-2 rounded-full hover:bg-yellow-500"
                >
                  Sending
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-[#FFAE12] w-[1920px] h-[75px]">
        <h1 className="font-bold text-white text-[20px] flex flex-center justify-center pt-5">
          ©2023 Dorottya Danku - All rights reserved!
        </h1>
      </div>
    </>
  );
}
