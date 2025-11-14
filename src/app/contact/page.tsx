"use client";

import Navbar from "@/components/global/Navbar";
import { Mail, Phone, MapPin, Copy, CheckCircle, Building, Globe, Clock } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const contactMethods = [
    {
      type: "email",
      icon: Mail,
      title: "Email",
      value: "a.sadeghi.ni@sejong.ac.kr",
      action: "Copy",
    },
    {
      type: "phone",
      icon: Phone,
      title: "Phone",
      value: "+82-2-6935-2474",
      action: "Call",
    },
    {
      type: "location",
      icon: MapPin,
      title: "Location",
      value: "Seoul, South Korea",
      action: "View",
    },
  ];

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container-section pt-20">
        <div className="section-header">
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            I&apos;m always open to collaborations, inquiries, and opportunities
          </p>
        </div>

        <div className="grid-responsive mb-12">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            const isCopied = copied === method.type;

            return (
              <div key={method.type} className="card card-interactive">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {method.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {method.value}
                    </p>
                    <button
                      onClick={() => handleCopy(method.value, method.type)}
                      className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <CheckCircle className="h-4 w-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          {method.action}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="flex items-start gap-4">
            <Building className="h-6 w-6 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Office Information
              </h3>
              <div className="space-y-2 text-gray-700 dark:text-gray-300">
                <p>Sejong University</p>
                <p>Department of Computer Science</p>
                <p>Seoul, South Korea</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

