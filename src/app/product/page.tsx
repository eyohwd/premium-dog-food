'use client';
import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function ProductPage(): JSX.Element {
  return (
    <div className="w-full bg-[#ffffff] flex flex-col justify-start items-center">
      {/* Hero Section */}
      <section className="w-full py-[40px] md:py-[80px]">
        <div className="w-full max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-[48px] justify-center items-center">
            {/* Main Heading */}
            <h1 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] font-inter-tight font-semibold leading-[30px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] text-center text-[#161723] w-full max-w-[800px]">
              What makes us different makes them stronger
            </h1>
            
            {/* Features Row */}
            <div className="flex flex-col lg:flex-row gap-[48px] justify-center items-center w-full">
              {/* Left Features Column */}
              <div className="flex flex-col gap-[48px] w-full lg:w-auto">
                {/* Real Food Feature */}
                <div className="flex flex-row gap-[24px] justify-start items-start">
                  <div className="w-[60px] h-[60px] bg-[#dbf8ca] rounded-[30px] p-[12px] flex-shrink-0">
                    <Image 
                      src="/images/img_food_1.svg" 
                      alt="Real Food Icon" 
                      width={36} 
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px] justify-center items-start flex-1">
                    <h3 className="text-[19px] font-inter-tight font-semibold leading-[23px] text-left text-[#161723]">
                      Real Food
                    </h3>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152]">
                      Wholesome recipes for dogs with real meat and veggies.
                    </p>
                  </div>
                </div>
                
                {/* Premium Ingredient Feature */}
                <div className="flex flex-row gap-[24px] justify-start items-start">
                  <div className="w-[60px] h-[60px] bg-[#f7efd5] rounded-[30px] p-[10px] flex-shrink-0">
                    <Image 
                      src="/images/img_pet_bowl_1.svg" 
                      alt="Premium Ingredient Icon" 
                      width={40} 
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px] justify-center items-start flex-1">
                    <h3 className="text-[19px] font-inter-tight font-semibold leading-[23px] text-left text-[#161723]">
                      Premium Ingredient
                    </h3>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152]">
                      Elevating pet care with unmatched safety and quality.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Center Image Stack */}
              <div className="relative w-full max-w-[370px] h-[370px] bg-[#ffffff] flex justify-center items-center">
                <Image 
                  src="/images/img_rectangle_40556.png" 
                  alt="Dog Food Bowl" 
                  width={370} 
                  height={370}
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex flex-row justify-start items-center">
                  <Image 
                    src="/images/img_rectangle_40557.png" 
                    alt="Food Ingredients" 
                    width={184} 
                    height={370}
                    className="w-[48%] h-full object-cover"
                  />
                  <Image 
                    src="/images/img_group_1171276355.svg" 
                    alt="Decorative Element" 
                    width={22} 
                    height={370}
                    className="w-[22px] h-full object-contain -ml-[10px]"
                  />
                </div>
              </div>
              
              {/* Right Features Column */}
              <div className="flex flex-col gap-[48px] w-full lg:w-auto">
                {/* Made Fresh Feature */}
                <div className="flex flex-row gap-[24px] justify-start items-start">
                  <div className="w-[60px] h-[60px] bg-[#c7f2e7] rounded-[30px] p-[12px] flex-shrink-0">
                    <Image 
                      src="/images/img_pet_food_1.svg" 
                      alt="Made Fresh Icon" 
                      width={36} 
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px] justify-center items-start flex-1">
                    <h3 className="text-[19px] font-inter-tight font-semibold leading-[23px] text-left text-[#161723]">
                      Made Fresh
                    </h3>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152]">
                      We prioritize maintaining the integrity of whole foods and nutrition.
                    </p>
                  </div>
                </div>
                
                {/* Vet Developed Feature */}
                <div className="flex flex-row gap-[24px] justify-start items-start">
                  <div className="w-[60px] h-[60px] bg-[#f7cabd] rounded-[30px] p-[12px] flex-shrink-0">
                    <Image 
                      src="/images/img_vet_1.svg" 
                      alt="Vet Developed Icon" 
                      width={36} 
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px] justify-center items-start flex-1">
                    <h3 className="text-[19px] font-inter-tight font-semibold leading-[23px] text-left text-[#161723]">
                      Vet Developed
                    </h3>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152]">
                      We raise the bar for dog nutrition, surpassing industry expectations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Section */}
            <div className="flex flex-col gap-[24px] justify-start items-center w-full max-w-[600px]">
              <Button 
                variant="primary"
                size="lg"
                className="w-full md:px[34px] lg:px-16 py-[12px] text-[16px] font-inter-tight font-semibold leading-[20px] text-center text-[#ffffff] bg-[#ee6f4b] rounded-[6px]"
              >
                Get your dog&apos;s healthy meal today!
              </Button>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-[24px] w-full">
                <div className="flex flex-row justify-center items-center gap-[8px]">
                  <Image 
                    src="/images/img_action_shield_check.svg" 
                    alt="Shield Check" 
                    width={16} 
                    height={16}
                    className="w-[16px] h-[16px]"
                  />
                  <span className="text-[13px] font-inter-tight font-normal leading-[16px] text-left text-[#414152]">
                    30-day money back guarantee
                  </span>
                </div>
                <div className="flex flex-row justify-center items-center gap-[8px]">
                  <Image 
                    src="/images/img_image_25.png" 
                    alt="Payment Method 1" 
                    width={38} 
                    height={24}
                    className="w-[38px] h-[24px]"
                  />
                  <Image 
                    src="/images/img_image_26.png" 
                    alt="Payment Method 2" 
                    width={38} 
                    height={24}
                    className="w-[38px] h-[24px]"
                  />
                  <Image 
                    src="/images/img_image_27.png" 
                    alt="Payment Method 3" 
                    width={38} 
                    height={24}
                    className="w-[38px] h-[24px]"
                  />
                  <Image 
                    src="/images/img_image_28.png" 
                    alt="Payment Method 4" 
                    width={38} 
                    height={24}
                    className="w-[38px] h-[24px]"
                  />
                  <Image 
                    src="/images/img_image_29.png" 
                    alt="Payment Method 5" 
                    width={38} 
                    height={24}
                    className="w-[38px] h-[24px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition Foundation Section */}
      <section className="w-full bg-[#f8f8f8] py-[80px]">
        <div className="w-full max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-[48px] justify-center items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-[48px] justify-start items-start w-full lg:w-[50%]">
              <div className="flex flex-col gap-[24px] justify-start items-start w-full">
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] font-inter-tight font-semibold leading-[30px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] text-left text-[#161723] w-full">
                  Nutrition is the foundation for longer, healthier lives in dogs.
                </h2>
                <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-full">
                  Invest in your dog&apos;s future with our scientifically formulated superfood-powered supplements. Give them the nutrition they deserve and watch them thrive with vitality, energy, and the joy of a longer, healthier life.
                </p>
              </div>
              <div className="flex flex-col gap-[24px] justify-center items-start w-full">
                <h3 className="text-[19px] font-inter-tight font-semibold leading-[23px] text-left text-[#161723]">
                  Key Points:
                </h3>
                <div className="flex flex-col gap-[24px] justify-start items-center w-full">
                  {/* 97% Stat */}
                  <div className="flex flex-row justify-between items-center w-full">
                    <span className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[33px] font-inter-tight font-bold leading-[24px] sm:leading-[28px] md:leading-[32px] lg:leading-[40px] text-left text-[#ee6f4b]">
                      97%
                    </span>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-[78%]">
                      Dogs choose our dog food over leading brands because of its real functional ingredients and delicious flavor.
                    </p>
                  </div>
                  {/* Divider Line */}
                  <div className="w-full h-[1px] bg-[#e2e2e7]"></div>
                  {/* 84% Stat */}
                  <div className="flex flex-row justify-between items-center w-full">
                    <span className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[33px] font-inter-tight font-bold leading-[24px] sm:leading-[28px] md:leading-[32px] lg:leading-[40px] text-left text-[#ee6f4b]">
                      84%
                    </span>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-[78%]">
                      Our dog food provides superior nutrition and a patented probiotic for optimal nutrient absorption.
                    </p>
                  </div>
                  {/* Divider Line */}
                  <div className="w-full h-[1px] bg-[#e2e2e7]"></div>
                  {/* 92% Stat */}
                  <div className="flex flex-row justify-between items-center w-full">
                    <span className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[33px] font-inter-tight font-bold leading-[24px] sm:leading-[28px] md:leading-[32px] lg:leading-[40px] text-left text-[#ee6f4b]">
                      92%
                    </span>
                    <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-[78%]">
                      Our dog food&apos;s high protein and fat digestibility contribute to ideal stool quality.
                    </p>
                  </div>
                </div>
              </div>
              <Button 
                variant="primary"
                size="lg"
                className="w-auto md:w-full px-[34px] py-[12px] text-[16px] font-inter-tight font-semibold leading-[20px] text-center text-[#ffffff] bg-[#ee6f4b] rounded-[6px]"
              >
                Give your furry friend the gift of wholesome nutrition
              </Button>
            </div>
            
            {/* Right Image */}
            <div className="w-full lg:w-[570px]">
              <Image 
                src="/images/img_rectangle_15.png" 
                alt="Happy Dog with Food" 
                width={570} 
                height={570}
                className="w-full h-auto object-cover rounded-[10px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gastrointestinal Health Section */}
      <section className="w-full py-[80px]">
        <div className="w-full max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-[80px] justify-center items-center">
            {/* First Row - Image Left, Content Right */}
            <div className="flex flex-col lg:flex-row gap-[48px] justify-center items-center w-full">
              <div className="w-full lg:w-[50%]">
                <Image 
                  src="/images/img_rectangle_8.png" 
                  alt="Dogs Eating Healthy Food" 
                  width={570} 
                  height={480}
                  className="w-full h-auto object-cover rounded-[10px]"
                />
              </div>
              <div className="flex flex-col gap-[24px] justify-start items-start w-full lg:w-[50%]">
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] font-inter-tight font-semibold leading-[30px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] text-left text-[#161723] w-full">
                  Improve overall gastrointestinal health for better nutrient absorption
                </h2>
                <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-full">
                  Through rigorous scientific studies and consultations with veterinarians, we have created a breakthrough formula exclusively tailored to combat the health challenges prevalent in dogs. A staggering 91% of our customers have reported significant improvements in their dogs&apos; health after incorporating our product into their diet.
                </p>
              </div>
            </div>
            
            {/* Second Row - Content Left, Image Right */}
            <div className="flex flex-col lg:flex-row gap-[48px] justify-center items-center w-full">
              <div className="flex flex-col gap-[24px] justify-start items-start w-full lg:w-[50%] order-2 lg:order-1">
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] font-inter-tight font-semibold leading-[30px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] text-left text-[#161723] w-full">
                  Prebiotics nourish the beneficial gut bacteria, supporting digestive health
                </h2>
                <p className="text-[16px] font-inter-tight font-normal leading-[24px] text-left text-[#414152] w-full">
                  Our dog food formula contains carefully selected prebiotics that work in harmony with the gut microbiota, providing the necessary nutrients for the growth and maintenance of beneficial bacteria, ultimately supporting digestive health.
                </p>
              </div>
              <div className="w-full lg:w-[50%] order-1 lg:order-2">
                <Image 
                  src="/images/img_rectangle_7.png" 
                  alt="Premium Dog Food Kibble" 
                  width={570} 
                  height={480}
                  className="w-full h-auto object-cover rounded-[10px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}