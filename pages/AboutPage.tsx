
import React from 'react';

// Fix: Create the AboutPage component to resolve routing and module not found errors.
const AboutPage: React.FC = () => {
    return (
        <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        About Us
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Handball Association of India
                    </p>
                </div>
                <div className="mt-12 text-lg text-gray-700 space-y-6">
                    <p>
                        The Handball Association of India (HAI) is the governing and controlling body for the sport of handball in the country. Established with the vision to promote and develop handball at all levels, we are affiliated with the International Handball Federation and the Asian Handball Federation.
                    </p>
                    <div className="prose lg:prose-xl mx-auto">
                        <h2>Our Mission</h2>
                        <p>
                            Our mission is to foster the growth of handball by organizing tournaments, conducting coaching camps, and providing a platform for players, coaches, and officials to excel. We aim to create a vibrant handball culture across the nation, from grassroots to elite levels.
                        </p>
                        <h2>What We Do</h2>
                        <ul>
                            <li>Organize national championships for various age groups (Senior, Junior, Sub-Junior).</li>
                            <li>Select and train national teams to participate in International Championships.</li>
                            <li>Conduct coaching and refereeing clinics to enhance skills and knowledge.</li>
                            <li>Promote handball in schools and colleges to nurture young talent.</li>
                            <li>Uphold the rules and regulations of the game as stipulated by the International Handball Federation (IHF).</li>
                        </ul>
                        <h2>Our Vision</h2>
                        <p>
                            We envision a future where handball is one of the most popular sports in India, with our players consistently achieving success on the international stage. We are committed to building a strong foundation for the sport, ensuring fair play, and fostering a spirit of sportsmanship among all participants.
                        </p>
                    </div>
                     <p className="pt-8 border-t border-gray-200">
                        Join us in our journey to elevate the sport of handball in India. Whether you are a player, coach, official, or a passionate fan, your support is invaluable.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;