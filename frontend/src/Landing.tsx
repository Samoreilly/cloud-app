import { Link } from 'react-router-dom';
import {useEffect, useRef, useState} from "react";
import gsap from 'gsap';
import './App.css';
import myImage from './assets/JobTrackr.png';
import bg from './assets/jbg.png';
import { ScrollTrigger} from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';
import { motion } from 'framer-motion';


const faqs = [
    {
        question: "What is PathToHire?",
        answer:
            "PathToHire is a tool that helps you track job applications and see interview dates on a calendar.",
    },
    {
        question: "Is this service free?",
        answer:
            "Yes. Tracking applications and the calendar are free.",
    },
    {
        question: "How do I track my application status?",
        answer:
            "You can mark each application with statuses like Applied, Interviewing, Rejected, or Hired. This helps you stay organized and focused.",
    },
    {
        question: "Is my data private and secure?",
        answer:
            "We protect your data by storing it securely and will never share it with third parties without your permission.",
    },
    {
        question: "Does Job Trackr offer job listings?",
        answer:
            "Currently, Job Trackr doesn’t provide job listings. You add the applications you want to track.",
    },
    {
        question: "How does the calendar work?",
        answer:
            "Interview dates you save on an application show up on the calendar.",
    }
];

export default function Landing() {

    gsap.registerPlugin(ScrollTrigger,SplitText,TextPlugin);

    const jb = useRef(null);
    const your = useRef(null)
    const hunt = useRef(null)
    const wit = useRef(null);
    const img = useRef(null);

    const tl = gsap.timeline();
    const [openIndexes, setOpenIndexes] = useState<number[]>([]);

    const toggle = (index: number) => {
        if (openIndexes.includes(index)) {
            setOpenIndexes(openIndexes.filter(i => i !== index));
        } else {
            setOpenIndexes([...openIndexes, index]);
        }
    };
    useEffect(() => {

        if (!jb.current || !your.current){
            console.log(your.current, your, "doesnt exist")
        }
        tl.fromTo(
            jb.current,
            { y: -300 },
            {
                y: 0,
                duration: 2,
                ease: 'bounce.out',
                scaleX: 1,
                scaleY: 1,
                transformOrigin: 'center bottom',
            }
        );
        tl.to(your.current, {
            scaleY: 0.8,
            duration: 0.3,
            transformOrigin: "bottom center",
            ease: "elastic.out(1,.4)"
        },.6)
        .to(your.current, {
            scaleY: 1,
            duration: 1,
            ease: "back.out(5)",
            color:"#7942FD"
        },.7)
        const element = wit.current;
        const text = element.textContent;
        let index = text.length;

// Step-by-step deletion
        function deleteText() {
            if (index > 0) {
                element.textContent = text.slice(0, --index);
                gsap.delayedCall(0.05, deleteText); // typing speed
            } else {
                // Once all characters are gone, replace with SVG
                element.innerHTML = `
      <svg width="70" height="70" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    `;
                gsap.fromTo(element, {x:-400, opacity: 0 }, {x:10, opacity: 1, duration: .7, ease:"power1" });

            }
        }

// Start after a delay
        gsap.delayedCall(2, deleteText); // wait 2s, then start


        // .set(img.current, { display: "block" }, ">")
        // .fromTo(
        //     img.current,
        //     { x:-650,opacity:0 },
        //     {
        //         delay:1,
        //         x: 0,
        //         duration: 2.7,
        //         opacity:1,
        //         transformOrigin: "right center",
        //         ease: "elastic.out(1,.9)"
        //     },
        //     1.5
        // );
        SplitText.create(hunt.current, {
            type: "chars",
            onSplit(self) {
                gsap.from(self.chars, {
                    delay:.8,
                    duration: .02,
                    y: -100,
                    autoAlpha: 1,
                    stagger: .3

                });
            }
        });

        // tl.to(your.current, {y: 0,scaleY:1,rotation:0, duration: 1.5, ease: "elastic.out"},1.5);

            tl.to(jb.current, { rotation:25 }, .3);
            tl.to(jb.current, { rotation:0,duration:4, ease: "elastic.out" },1.5 );
            tl.to(jb.current, {duration:3, color: "blue",   textShadow: "0px 0px 12px rgba(59, 130, 246, .2)"});


            // gsap.fromTo(
            //     jb.current,
            //     { y: -300 },
            //     {
            //         y: 0,
            //         duration: 2,
            //         ease: 'bounce.out',
            //         scaleX: 1,
            //         scaleY: 1,
            //         transformOrigin: 'center bottom',
            //     }
            // );
            //
            // tl.to(jb.current, { rotation:25 }, "jb+=.2");
            // tl.to(jb.current, { rotation:0,duration:3, ease: "elastic.out" }, "jb+=1.4" );
            // tl.to(jb.current, {duration:3, color: "blue",   textShadow: "0px 0px 12px rgba(59, 130, 246, .2)"}, "jb+=2.2" );

    }, []);

    return (
        <div className="overflow-x-hidden overflow-y-hidden min-h-screen bg-gray-50 animate-scroll-bg"
             style={{
                 backgroundImage: `url(${bg})`,
                 backgroundSize: "cover",
                 backgroundPosition: "center",
             }}
        >

            <nav className="bg-white shadow-sm relative">
                <div className="max-w-7xl mx-auto py-2 flex items-center">
                    <Link to="/home">
                        <img
                            src={myImage}
                            alt="PathToHire Logo"
                            className="h-12 md:h-16"
                        />
                    </Link>
                    <span className="text-2xl md:text-3xl font-bold text-blue-600">PathToHire</span>

                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-0 md:py-12">
                <section className="flex flex-col text-center">
                    <h1 className="flex flex-col items-center text-3xl md:text-5xl lg:text-6xl font-bold text-gray-800">
                        <span className="mb-2">Simplify <span ref={your} className="inline-block">Your </span> <span className="inline-block" ref={hunt}>Hunt</span></span>
                        <span className="flex items-center gap-2 mb-3">
                            <span ref={wit} className="inline-block">with</span><span className="mt-2" ><svg ref={img} style={{ display: "none" }} xmlns="http://www.w3.org/2000/svg"
                                                                                           width="60" height="60" viewBox="0 0 24 24"
                                                                                           fill="none" stroke="currentColor"
                                                                                           stroke-width="2" stroke-linecap="round"
                                                                                           stroke-linejoin="round"
                                                                                           className="lucide lucide-arrow-right-icon lucide-arrow-right"><path
                            d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span> <span ref={jb}
                                                                                           className="bg-gradient-to-r from-indigo-600 to-purple-500 text-transparent bg-clip-text p-1 transform -rotate-1">PathToHire</span>
                        </span>
                        <span className="flex justify-center items-center text-2xl md:text-3xl mb-6 font-normal gap-2">
                            Track
                            <svg
                                xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                className="lucide lucide-file-text-icon lucide-file-text mt-1"><path
                                d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path
                                d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path
                                d="M16 17H8"/>
                            </svg>
                            Apply
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                     className="lucide lucide-check-check-icon lucide-check-check mt-1"><path d="M18 6 7 17l-5-5"/><path
                                    d="m22 10-7.5 7.5L13 16"/>
                                </svg>
                            Follow up
                        </span>
                        <span
                            className="mt-2 text-xl md:text-2xl px-4 py-2 bg-indigo-100 rounded-full text-indigo-600 transform hover:scale-105 transition-transform cursor-pointer">
                            Keep every application in one place
                        </span>
                    </h1>


                        <div className="flex justify-center gap-3 w-full mt-8 mb-6">
                            <Link to="/login" className="px-6 py-3 font-semibold border border-gray-200 rounded-lg shadow-sm hover:bg-blue-50">Log in</Link>
                            <Link to="/signup" className="px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700">Sign up</Link>
                        </div>

                </section>
            </main>

            <div className="px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-20">
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100 text-center">
                        <h3 className="font-semibold text-lg mb-2">Application tracker</h3>
                        <p className="text-gray-600 text-sm">Save the company, role, status, and notes for each application.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100 text-center">
                        <h3 className="font-semibold text-lg mb-2">Calendar</h3>
                        <p className="text-gray-600 text-sm">Interview dates from your applications show up on a month view.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100 text-center">
                        <h3 className="font-semibold text-lg mb-2">Status timeline</h3>
                        <p className="text-gray-600 text-sm">See where each application sits, from applied through hired or rejected.</p>
                    </div>
                </div>
            </div>
            <div className="w-[calc(100vw)]">

                <div className="max-w-3xl mx-auto px-5 py-8">
                    <h2 className="text-2xl font-bold mb-6 text-center md:mt-20  mt-110">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                whileHover={{scale: 1.02}}
                                whileTap={{scale: .99999}}
                                key={index}
                                className="border border-gray-200 rounded-lg p-4 shadow-sm"
                                onClick={() => toggle(index)}
                            >
                                <button
                                    className="w-full text-left flex justify-between items-center text-blue-600 font-medium text-lg"
                                >
                                {faq.question}
                                    <span className="ml-2">
                                    {openIndexes.includes(index) ? "−" : "+"}
                                  </span>
                                </button>
                                    {openIndexes.includes(index) && (
                                        <p className="mt-3 text-gray-700 text-sm">{faq.answer}</p>
                                    )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <footer className="mt-12 py-6 bg-white bg-opacity-80">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center text-gray-600">
                    <span className="absolute left-0 bottom-0">© 2025 PathToHire. All rights reserved.</span>
                    <Link to="/terms-of-service"><span className="p-4">Terms Of Service</span></Link>
                    <Link to="/privacy-policy"><span className="p-4">Privacy Policy</span></Link>
                </div>
            </footer>
        </div>
    );
}