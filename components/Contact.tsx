
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { EMAIL, GITHUB, LINKEDIN } from '../constants';

const Contact: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormStatus('submitting');
        
        const form = e.currentTarget;
        const data = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/myzpbqla", {
                method: "POST",
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setFormStatus('success');
                form.reset();
            } else {
                setFormStatus('error');
            }
        } catch (error) {
            setFormStatus('error');
        }
    };

    return (
        <section id="contact" className="py-32 px-6 md:px-12 bg-[#F5F2EB] relative">
            <div className="max-w-[1800px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    
                    {/* Left: Info */}
                    <div>
                        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-8">Get in Touch</span>
                        <h2 className="text-5xl md:text-7xl font-serif text-[#2C2A26] mb-12 leading-tight">
                            Let's start a <br/> conversation.
                        </h2>
                        <p className="text-lg text-[#5D5A53] font-light leading-relaxed mb-12 max-w-md">
                            I'm currently open to full-time opportunities and freelance collaborations. If you have a project that needs a hybrid of data intelligence and robust engineering, let's talk.
                        </p>

                        <div className="space-y-6">
                            <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 text-xl font-serif text-[#2C2A26] hover:opacity-60 transition-opacity">
                                <span className="w-12 h-[1px] bg-[#2C2A26]"></span>
                                {EMAIL}
                            </a>
                            <div className="flex gap-8 pl-16">
                                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors">LinkedIn</a>
                                <a href={GITHUB} target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors">GitHub</a>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="bg-white p-8 md:p-12 shadow-2xl shadow-[#2C2A26]/5 border border-[#EBE7DE]">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-[#2C2A26]">Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    required 
                                    className="w-full bg-[#F5F2EB] border-b-2 border-[#D6D1C7] px-4 py-4 text-[#2C2A26] outline-none focus:border-[#2C2A26] transition-colors"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#2C2A26]">Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email" 
                                    required 
                                    className="w-full bg-[#F5F2EB] border-b-2 border-[#D6D1C7] px-4 py-4 text-[#2C2A26] outline-none focus:border-[#2C2A26] transition-colors"
                                    placeholder="jane@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#2C2A26]">Message</label>
                                <textarea 
                                    id="message" 
                                    name="message" 
                                    rows={5} 
                                    required 
                                    className="w-full bg-[#F5F2EB] border-b-2 border-[#D6D1C7] px-4 py-4 text-[#2C2A26] outline-none focus:border-[#2C2A26] transition-colors resize-none"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                disabled={formStatus === 'submitting'}
                                className="w-full bg-[#2C2A26] text-[#F5F2EB] py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#433E38] transition-colors disabled:opacity-50"
                            >
                                {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                            </button>

                            {formStatus === 'success' && (
                                <p className="text-green-600 text-sm text-center mt-4">Message sent successfully!</p>
                            )}
                            {formStatus === 'error' && (
                                <p className="text-red-600 text-sm text-center mt-4">Something went wrong. Please try again.</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
