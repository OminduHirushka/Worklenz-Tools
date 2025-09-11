"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";
import I18nProvider from "@/components/I18nProvider";

function HomeContent() {
  const { t } = useTranslation("common");
  const { currentLanguage, changeLanguage } = useLanguage();

  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isCapabilitiesOpen, setIsCapabilitiesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/worklenz.svg"
                alt="WorkLenz"
                width={180}
                height={35}
                className="h-8 w-auto sm:h-9 lg:h-10"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {/* Features Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors"
                  onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                  onMouseEnter={() => setIsFeaturesOpen(true)}
                  onMouseLeave={() => setIsFeaturesOpen(false)}
                >
                  {t("navigation.features")}
                  <svg
                    className={`ml-1 w-4 h-4 transition-transform ${
                      isFeaturesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isFeaturesOpen && (
                  <div
                    className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 mt-1 z-[60]"
                    onMouseEnter={() => setIsFeaturesOpen(true)}
                    onMouseLeave={() => setIsFeaturesOpen(false)}
                  >
                    <a
                      href="#kanban"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("features.kanbanBoards.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("features.kanbanBoards.description")}
                      </div>
                    </a>
                    <a
                      href="#time-tracking"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("features.timeTracking.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("features.timeTracking.description")}
                      </div>
                    </a>
                    <a
                      href="#project-management"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("features.projectManagement.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("features.projectManagement.description")}
                      </div>
                    </a>
                    <a
                      href="#team-collaboration"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("features.teamCollaboration.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("features.teamCollaboration.description")}
                      </div>
                    </a>
                  </div>
                )}
              </div>

              {/* Capabilities Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors"
                  onClick={() => setIsCapabilitiesOpen(!isCapabilitiesOpen)}
                  onMouseEnter={() => setIsCapabilitiesOpen(true)}
                  onMouseLeave={() => setIsCapabilitiesOpen(false)}
                >
                  {t("navigation.capabilities")}
                  <svg
                    className={`ml-1 w-4 h-4 transition-transform ${
                      isCapabilitiesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isCapabilitiesOpen && (
                  <div
                    className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 mt-1 z-[60]"
                    onMouseEnter={() => setIsCapabilitiesOpen(true)}
                    onMouseLeave={() => setIsCapabilitiesOpen(false)}
                  >
                    <a
                      href="#automation"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("capabilities.workflowAutomation.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("capabilities.workflowAutomation.description")}
                      </div>
                    </a>
                    <a
                      href="#reporting"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("capabilities.advancedReporting.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("capabilities.advancedReporting.description")}
                      </div>
                    </a>
                    <a
                      href="#integrations"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("capabilities.integrations.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("capabilities.integrations.description")}
                      </div>
                    </a>
                    <a
                      href="#custom-fields"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {t("capabilities.customFields.title")}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {t("capabilities.customFields.description")}
                      </div>
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#pricing"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {t("navigation.pricing")}
              </a>
              <a
                href="#blog"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {t("navigation.blog")}
              </a>
              <a
                href="#use-cases"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {t("navigation.useCases")}
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                className="text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                {t("navigation.logIn")}
              </button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors min-h-[44px]">
                {t("navigation.tryForFree")}
              </button>

              {/* Language Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors border border-gray-300 px-3 py-2 rounded-lg min-h-[44px]"
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  onBlur={() => setTimeout(() => setIsLanguageOpen(false), 200)}
                >
                  {currentLanguage}
                  <svg
                    className={`ml-1 w-4 h-4 transition-transform ${
                      isLanguageOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isLanguageOpen && (
                  <div className="absolute top-full right-0 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 mt-1 z-[60]">
                    <button
                      onClick={() => {
                        changeLanguage("EN");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.english")}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage("ES");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.spanish")}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage("PT");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.portuguese")}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage("DE");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.german")}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage("ALB");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.albanian")}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage("ZH");
                        setIsLanguageOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {t("languages.chinese")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-xl z-[60]">
              <div className="px-4 py-4 space-y-4">
                {/* Mobile Features */}
                <div>
                  <button
                    className="flex items-center justify-between w-full text-left text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                    onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                  >
                    {t("navigation.features")}
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        isFeaturesOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {isFeaturesOpen && (
                    <div className="pl-4 space-y-2 mt-2">
                      <a
                        href="#kanban"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("features.kanbanBoards.title")}
                      </a>
                      <a
                        href="#time-tracking"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("features.timeTracking.title")}
                      </a>
                      <a
                        href="#project-management"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("features.projectManagement.title")}
                      </a>
                      <a
                        href="#team-collaboration"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("features.teamCollaboration.title")}
                      </a>
                    </div>
                  )}
                </div>

                {/* Mobile Capabilities */}
                <div>
                  <button
                    className="flex items-center justify-between w-full text-left text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                    onClick={() => setIsCapabilitiesOpen(!isCapabilitiesOpen)}
                  >
                    {t("navigation.capabilities")}
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        isCapabilitiesOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {isCapabilitiesOpen && (
                    <div className="pl-4 space-y-2 mt-2">
                      <a
                        href="#automation"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("capabilities.workflowAutomation.title")}
                      </a>
                      <a
                        href="#reporting"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("capabilities.advancedReporting.title")}
                      </a>
                      <a
                        href="#integrations"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("capabilities.integrations.title")}
                      </a>
                      <a
                        href="#custom-fields"
                        className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                      >
                        {t("capabilities.customFields.title")}
                      </a>
                    </div>
                  )}
                </div>

                <a
                  href="#pricing"
                  className="block text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                >
                  {t("navigation.pricing")}
                </a>
                <a
                  href="#blog"
                  className="block text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                >
                  {t("navigation.blog")}
                </a>
                <a
                  href="#use-cases"
                  className="block text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                >
                  {t("navigation.useCases")}
                </a>

                {/* Mobile Auth Buttons */}
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <button className="block w-full text-center text-gray-600 hover:text-gray-900 font-medium transition-colors py-3 min-h-[44px]">
                    {t("navigation.logIn")}
                  </button>
                  <button className="block w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors min-h-[44px]">
                    {t("navigation.tryFree")}
                  </button>
                  <button className="block w-full text-blue-600 border border-blue-600 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors min-h-[44px]">
                    {t("navigation.starGithub")}
                  </button>

                  {/* Mobile Language Selector */}
                  <div className="pt-3 border-t border-gray-100">
                    <button
                      className="flex items-center justify-between w-full text-left text-gray-600 hover:text-gray-900 font-medium transition-colors py-2"
                      onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                    >
                      {t("navigation.language")} ({currentLanguage})
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          isLanguageOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isLanguageOpen && (
                      <div className="pl-4 space-y-2 mt-2">
                        <button
                          onClick={() => {
                            changeLanguage("EN");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.english")}
                        </button>
                        <button
                          onClick={() => {
                            changeLanguage("ES");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.spanish")}
                        </button>
                        <button
                          onClick={() => {
                            changeLanguage("PT");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.portuguese")}
                        </button>
                        <button
                          onClick={() => {
                            changeLanguage("DE");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.german")}
                        </button>
                        <button
                          onClick={() => {
                            changeLanguage("ALB");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.albanian")}
                        </button>
                        <button
                          onClick={() => {
                            changeLanguage("ZH");
                            setIsLanguageOpen(false);
                          }}
                          className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                        >
                          {t("languages.chinese")}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-white/90 backdrop-blur-sm py-8 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Text */}
          <div className="text-center mb-8 md:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 mb-4 md:mb-6 leading-tight">
              {t("hero.title")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
              {t("hero.subtitle")}
            </p>
          </div>

          {/* Mobile-First Layout: Single Column on Mobile, Two Column on Desktop */}
          <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-12 lg:items-start">
            {/* Kanban Board - Full width on mobile, 2/3 on desktop */}
            <div className="lg:col-span-2 order-1 lg:order-1">
              <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg lg:shadow-xl border border-gray-100 p-4 sm:p-6 lg:p-8">
                {/* Board Header */}
                <div className="mb-6 lg:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {t("kanban.title")}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                    <span>🔗 {t("kanban.link")}</span>
                    <span>📝 {t("kanban.task")}</span>
                    <span>👥 {t("kanban.user")}</span>
                    <span>📅 {t("kanban.assignee")}</span>
                  </div>
                </div>

                {/* Responsive Kanban Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  {/* To Do Column */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-700 flex items-center">
                        <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                        {t("kanban.columns.todo")}
                      </h4>
                      <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                        2
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white p-3 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            Development Project
                          </span>
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
                            D
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Create the technical requirements
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                            Task
                          </span>
                          <span className="text-xs text-gray-400">Nov 15</span>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            Marketing Campaign
                          </span>
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                            M
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Plan social media strategy
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">
                            Campaign
                          </span>
                          <span className="text-xs text-gray-400">Nov 20</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* In Progress Column */}
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-700 flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        {t("kanban.columns.inprogress")}
                      </h4>
                      <span className="bg-blue-200 text-blue-600 px-2 py-1 rounded-full text-xs">
                        3
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            Website Redesign
                          </span>
                          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">
                            W
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Update homepage layout
                        </p>
                        <div className="mb-2">
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-blue-500 h-1.5 rounded-full"
                              style={{ width: "65%" }}
                            ></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">
                            Design
                          </span>
                          <span className="text-xs text-gray-400">Nov 18</span>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            API Integration
                          </span>
                          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                            A
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Connect third-party services
                        </p>
                        <div className="mb-2">
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-blue-500 h-1.5 rounded-full"
                              style={{ width: "40%" }}
                            ></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">
                            Backend
                          </span>
                          <span className="text-xs text-gray-400">Nov 25</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Done Column */}
                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-700 flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        {t("kanban.columns.done")}
                      </h4>
                      <span className="bg-green-200 text-green-600 px-2 py-1 rounded-full text-xs">
                        4
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-green-200 opacity-75">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            ✓ User Research
                          </span>
                          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs">
                            U
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Completed user interviews
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-xs">
                            Research
                          </span>
                          <span className="text-xs text-gray-400">Nov 10</span>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow-sm border border-green-200 opacity-75">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            ✓ Project Setup
                          </span>
                          <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center text-white text-xs">
                            P
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Repository and tools ready
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                            Setup
                          </span>
                          <span className="text-xs text-gray-400">Nov 5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section - Full width on mobile, 1/3 on desktop */}
            <div className="lg:col-span-1 order-2 lg:order-2">
              <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg border border-gray-100 p-6 lg:p-8 lg:sticky lg:top-24">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
                  {t("cta.title")}
                </h3>

                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  {t("cta.subtitle")}
                </p>

                <div className="space-y-3 sm:space-y-4 mb-6 lg:mb-8">
                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.customize.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.customize.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.addTasks.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.addTasks.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.deadlines.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.deadlines.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.timeTracking.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.timeTracking.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.organized.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.organized.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {t("cta.features.productivity.title")}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {t("cta.features.productivity.description")}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 mb-4 lg:mb-6 leading-relaxed">
                  {t("cta.additional")}
                </p>

                <button className="w-full bg-blue-600 text-white py-3 sm:py-4 px-6 rounded-lg font-semibold text-base sm:text-lg hover:bg-blue-700 transition-colors mb-3 sm:mb-4 min-h-[44px]">
                  {t("cta.button")}
                </button>

                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  {t("cta.freePlan")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white/90 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            {t("faq.title")}
          </h2>

          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t("faq.items.0.question")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("faq.items.0.answer")}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t("faq.items.1.question")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("faq.items.1.answer")}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t("faq.items.2.question")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("faq.items.2.answer")}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t("faq.items.3.question")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("faq.items.3.answer")}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t("faq.items.4.question")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("faq.items.4.answer")}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is there a limit to how many boards or tasks I can create?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                No limits! With WorkLenz&apos;s full plan, you can create
                unlimited boards and tasks to manage multiple projects at once.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is the Kanban board available on mobile?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Yes. WorkLenz&apos;s Kanban boards are fully responsive, so you
                can manage your tasks from any device—desktop, tablet, or
                smartphone.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How much does the Kanban board feature cost?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The Kanban board is included in WorkLenz&apos;s full suite of
                tools for just $20/month, along with time tracking, invoicing,
                contracts, proposals, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="md:col-span-1">
              <div className="mb-4 bg-white p-3 rounded-lg inline-block">
                <Image
                  src="/worklenz.svg"
                  alt="WorkLenz"
                  width={180}
                  height={35}
                  className="h-8 w-auto"
                />
              </div>
              <p className="text-blue-200 text-sm leading-relaxed mb-6">
                {t("footer.description")}
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.756-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-12C24.007 5.367 18.641.001.012.001z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">
                {t("footer.company.title")}
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.company.about")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.company.contact")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">
                {t("footer.product.title")}
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.product.roadmap")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.product.feedback")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">
                {t("footer.resources.title")}
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.resources.blog")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {t("footer.resources.community")}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-blue-800 mt-12 pt-8 text-center">
            <p className="text-blue-200 text-sm">{t("footer.copyright")}</p>
            <div className="flex justify-center space-x-6 mt-4">
              <a
                href="#"
                className="text-blue-200 hover:text-white transition-colors text-sm"
              >
                {t("footer.terms")}
              </a>
              <a
                href="#"
                className="text-blue-200 hover:text-white transition-colors text-sm"
              >
                {t("footer.privacy")}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <I18nProvider>
      <HomeContent />
    </I18nProvider>
  );
}
