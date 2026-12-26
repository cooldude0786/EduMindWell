'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { FreeConsultationDialog } from '@/components/landing/FreeConsultationDialog'
import { AUDIENCE_CARDS } from '@/lib/landing-constants'

type AnchorNavItem = {
  kind: 'anchor'
  label: string
  href: string
  id: string
}

type DropdownItem = {
  title: string
  description: string
  image?: string | string[]
  href?: string
  showTitle?: boolean
  showDescription?: boolean
}

type DropdownNavItem = {
  kind: 'dropdown'
  label: string
  id: string
  items: DropdownItem[]
}

type NavItem = AnchorNavItem | DropdownNavItem

type NavigationContent = {
  section: 'CAREER' | 'MINDSET' | 'WELLNESS'
  itemKey: string
  title: string
  description: string
  imageUrl: string | null
  showTitle: boolean
  showDescription: boolean
}

const NAV_ITEMS: NavItem[] = [
  { kind: 'anchor', label: 'Home', href: '#hero', id: 'hero' },
  {
    kind: 'dropdown',
    label: 'Career',
    id: 'career',
    items: [
      {
        title: 'Career Assessments',
        description: 'Assessment-led discovery inspired by the Edumilestones flow.',
        image: '/CA.jpeg',
        href: 'https://emw.edumilestones.com/',
      },
      {
        title: 'Career Counselling',
        description:
          'Expert counsellors review the report and guide students through the dashboard.',
        image: '/CC.jpeg',
        href: '/career/counselling',
      },
      {
        title: 'Career Library',
        description: 'A growing reference library for careers, pathways, and planning.',
        image: '/CL.jpeg',
        href: 'https://emw.edumilestones.com/global-career-library/',
      },
    ],
  },
  {
    kind: 'dropdown',
    label: 'Mindset',
    id: 'workshops',
    items: AUDIENCE_CARDS.map((card) => ({
      title: card.title,
      description: card.description,
      image: card.image,
      href:
        card.title === 'Students'
          ? '/student'
          : card.title === 'Parents'
            ? '/parent'
            : '/professional',
    })),
  },
  {
    kind: 'dropdown',
    label: 'Wellness',
    id: 'wellness',
    items: [
      {
        title: 'Customized Therapeutic Meditation',
        description:
          'Personalized meditation sessions that support calm, balance, and better emotional awareness.',
        image: '/Therapeutic.jpeg',
      },
      {
        title: 'Individual Wellness Coaching',
        description:
          'One-on-one guidance for health, relationships, career, and life decisions.',
        image: '/oneToOne.jpeg',
      },
      {
        title: 'Group Meditation and Wellness Programs',
        description:
          'Tailored sessions for schools, parents, students, teachers, corporates, and communities.',
        image: '/groupMed.jpeg',
      },
      {
        title: 'Learning Videos',
        description:
          'Short learning content to support ongoing wellness practice and consistency.',
        image: '/LearningVideo.jpeg',
      },
    ],
  },
  { kind: 'anchor', label: 'Testimonials', href: '#stories', id: 'stories' },
  { kind: 'anchor', label: 'Gallery', href: '#gallery', id: 'gallery' },
  { kind: 'anchor', label: 'Contact', href: '#contact', id: 'contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [hasScroll, setHasScroll] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [desktopMenu, setDesktopMenu] = useState<DropdownNavItem | null>(null)
  const [consultationOpen, setConsultationOpen] = useState(false)
  const [consultationTopic, setConsultationTopic] = useState<string | undefined>()
  const [rotationIndex, setRotationIndex] = useState(0)
  const [activeAnchorId, setActiveAnchorId] = useState('hero')
  const [navigationContent, setNavigationContent] = useState<NavigationContent[]>([])
  const desktopNavRef = useRef<HTMLDivElement>(null)
  const desktopDropdownRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)

  const navItems = useMemo(() => {
    const sectionByLabel: Record<string, NavigationContent['section']> = {
      Career: 'CAREER',
      Mindset: 'MINDSET',
      Wellness: 'WELLNESS',
    }

    return NAV_ITEMS.map((item) => {
      if (item.kind !== 'dropdown') return item
      const section = sectionByLabel[item.label]
      const records = navigationContent.filter((content) => content.section === section)
      if (records.length === 0) return item

      return {
        ...item,
        items: records.map((content) => ({
          title: content.title,
          description: content.description,
          image: content.imageUrl || undefined,
          showTitle: content.showTitle,
          showDescription: content.showDescription,
          href: item.label === 'Career' && content.itemKey === 'assessment'
            ? 'https://emw.edumilestones.com/'
            : item.label === 'Career' && content.itemKey === 'counselling'
              ? '/career/counselling'
              : item.label === 'Career' && content.itemKey === 'library'
                ? 'https://emw.edumilestones.com/global-career-library/'
                : item.label === 'Mindset' && content.title === 'Students'
                  ? '/student'
                  : item.label === 'Mindset' && content.title === 'Parents'
                    ? '/parent'
                    : item.label === 'Mindset' && content.title === 'Teachers / Professionals'
                      ? '/professional'
                      : undefined,
        })),
      }
    })
  }, [navigationContent])

  const getRotatingImage = (
    image: string | string[] | undefined,
    offset = 0,
  ) => {
    if (!image) {
      return undefined
    }

    return Array.isArray(image)
      ? image[(rotationIndex + offset) % image.length]
      : image
  }

  function closeDesktopDropdown() {
    setActiveDropdown(null)

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
    }

    closeTimerRef.current = window.setTimeout(() => {
      setDesktopMenu(null)
    }, 260)
  }

  function openDesktopDropdown(label: string) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }

    const nextMenu = navItems.find(
      (item): item is DropdownNavItem =>
        item.kind === 'dropdown' && item.label === label,
    )

    if (nextMenu) {
      setDesktopMenu(nextMenu)
      setActiveDropdown(label)
    }
  }

  useEffect(() => {
    fetch('/api/navigation-content')
      .then((response) => (response.ok ? response.json() : []))
      .then((items: NavigationContent[]) => setNavigationContent(items))
      .catch((error) => console.error('Failed to fetch navigation content:', error))
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setHasScroll(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (pathname !== '/') {
      return
    }

    const sectionIds = navItems.map((item) => item.id)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target?.id) {
          setActiveAnchorId(visibleEntry.target.id)
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-20% 0px -40% 0px',
      },
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [navItems, pathname])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRotationIndex((current) => current + 1)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        !desktopNavRef.current?.contains(target) &&
        !desktopDropdownRef.current?.contains(target) &&
        !mobileMenuRef.current?.contains(target)
      ) {
        closeDesktopDropdown()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDesktopDropdown()
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const isActiveNavItem = (item: NavItem) => {
    if (pathname === '/gallery') {
      return item.id === 'gallery'
    }

    if (pathname === '/') {
      return activeAnchorId === item.id
    }

    if (item.id === 'workshops') {
      return (
        pathname === '/workshops'
        || pathname.startsWith('/student')
        || pathname.startsWith('/parent')
        || pathname.startsWith('/professional')
      )
    }

    return false
  }

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    closeDesktopDropdown()

    if (href.startsWith('#')) {
      if (pathname === '/') {
        const element = document.querySelector(href)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
        return
      }

      if (href === '#gallery') {
        window.location.assign('/gallery')
        return
      }

      window.location.assign(`/${href}`)
      return
    }

    window.location.assign(href)
  }

  const handleExternalLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('http')) {
      setMobileMenuOpen(false)
      closeDesktopDropdown()
      return
    }

    event.preventDefault()
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const handleConsultationClick = () => {
    setMobileMenuOpen(false)
    closeDesktopDropdown()
    setConsultationTopic(undefined)
    setConsultationOpen(true)
  }

  const handleServiceConnect = (service: string) => {
    setMobileMenuOpen(false)
    closeDesktopDropdown()
    setConsultationTopic(service)
    setConsultationOpen(true)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    closeDesktopDropdown()
  }

  const toggleDropdown = (label: string) => {
    setMobileMenuOpen(false)
    if (activeDropdown === label) {
      closeDesktopDropdown()
      return
    }

    openDesktopDropdown(label)
  }

  return (
    <nav
      className={`glass-navbar ${
        hasScroll ? 'shadow-md' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6" tabIndex={-1}>
        <div className="flex items-center justify-between py-3 sm:py-4">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Image
              src="/brandLogo.png"
              alt="EduMindWell logo"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold leading-none">
                <span className="text-black">Edu</span>
                <span className="text-primary">Mind</span>
                <span className="text-black">Well</span>
              </span>
              <span className="font-slogan text-[10px] tracking-widest text-primary">
                Aligning Career, Mind and Well-being
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div
            ref={desktopNavRef}
            className="hidden items-center gap-2 font-h3 font-medium text-sm lg:flex"
          >
            {navItems.map((item) => {
              if (item.kind === 'anchor') {
                const isActive = isActiveNavItem(item)

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.href)}
                    className={`cursor-pointer rounded-full px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? 'text-primary'
                        : 'text-slate-600 hover:bg-white/60 hover:text-primary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                )
              }

              const isOpen = activeDropdown === item.label
              const isActive = isOpen || isActiveNavItem(item)

              return (
                <div key={item.label}>
                  <button
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={isOpen}
                    className={`cursor-pointer inline-flex items-center gap-1 rounded-full px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? 'bg-white/70 text-primary shadow-sm'
                        : 'text-slate-600 hover:bg-white/60 hover:text-primary'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              )
            })}
          </div>

          {desktopMenu && (
            <div
              className="dropdown-scrollbar fixed left-0 right-0 top-19.5 z-40 hidden max-h-[calc(100vh-5rem)] overflow-y-auto lg:block"
            >
              <div className="w-full bg-transparent">
                <div className="mx-auto max-w-7xl px-6 py-6">
                  <div
                    ref={desktopDropdownRef}
                    className={`glass-dropdown rounded-[28px] px-8 py-7 ${
                      activeDropdown ? 'dropdown-panel-enter' : 'dropdown-panel-exit'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[10px] uppercase tracking-[0.35em] text-secondary font-label-bold">
                        {desktopMenu.label}
                      </p>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={closeDesktopDropdown}
                        aria-label="Close dropdown menu"
                        className="h-8 w-8 rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:bg-slate-100 hover:text-slate-900"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {desktopMenu.items.map((menuItem, index) => {
                        const currentImage = getRotatingImage(menuItem.image, index)
                        const showText = Boolean(
                          (menuItem.showTitle !== false && menuItem.title) ||
                          (menuItem.showDescription !== false && menuItem.description),
                        )
                        const cardClass = `dropdown-item-enter group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-100 bg-white shadow-[0_6px_16px_rgba(15,23,42,0.03)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_10px_22px_rgba(15,23,42,0.08)]`
                        const itemAnimationStyle = { animationDelay: `${index * 70}ms` }
                        const cardContent = (
                          <>
                            {currentImage ? (
                              <>
                                <div className="relative aspect-video overflow-hidden">
                                  <Image
                                    src={currentImage}
                                    alt=""
                                    fill
                                    className="object-cover duration-200 group-hover:scale-105"
                                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    priority={menuItem.title === 'Career Assessments'}
                                  />
                                </div>
                                {showText && <div className={`flex-1 border-t px-6 py-5 ${
                                  index === 1
                                    ? 'border-secondary/25 bg-secondary/20'
                                    : index === 2
                                      ? 'border-tertiary/25 bg-tertiary/20'
                                      : 'border-primary/25 bg-primary/20'
                                }`}>
                                  {menuItem.showTitle !== false && <h4 className="font-h3 text-[15px] text-primary">{menuItem.title}</h4>}
                                  {menuItem.showDescription !== false && <p className="mt-1 text-[14px] leading-relaxed text-on-surface-variant">{menuItem.description}</p>}
                                </div>}
                              </>
                            ) : (
                              showText && <div className="p-6">
                                {menuItem.showTitle !== false && <h4 className="mt-10 font-h3 text-[15px] text-primary">{menuItem.title}</h4>}
                                {menuItem.showDescription !== false && <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{menuItem.description}</p>}
                              </div>
                            )}
                            {menuItem.href ? (
                              <div className="mt-auto flex w-full items-center justify-between border-t border-slate-100 px-6 py-4 text-sm font-semibold text-primary">
                                <span>Explore</span>
                                <ArrowUpRight className="h-4 w-4" />
                              </div>
                            ) : desktopMenu.label !== 'Career' ? (
                              <button
                                type="button"
                                onClick={() => handleServiceConnect(menuItem.title)}
                                className="mt-auto flex w-full items-center justify-between border-t border-slate-100 px-6 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                              >
                                <span>Connect with us</span>
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </button>
                            ) : null}
                          </>
                        )

                        return menuItem.href ? (
                          <a
                            key={menuItem.title}
                            href={menuItem.href}
                            target={menuItem.href.startsWith('http') ? '_blank' : undefined}
                            rel={menuItem.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={(event) => handleExternalLinkClick(event, menuItem.href!)}
                            className={cardClass}
                            style={itemAnimationStyle}
                          >
                            {cardContent}
                          </a>
                        ) : (
                          <div key={menuItem.title} className={cardClass} style={itemAnimationStyle}>
                            {cardContent}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button
              onClick={handleConsultationClick}
              className="hidden lg:inline-flex h-auto cursor-pointer bg-on-tertiary-container rounded-full px-6 py-2.5 text-button font-button shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:scale-[0.98] hover:bg-primary"
              style={{ color: '#ffffff' }}
            >
              Book a Free Consulting Session
            </Button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="relative z-10 cursor-pointer transition-transform duration-200 hover:scale-105 lg:hidden"
              onClick={mobileMenuOpen ? closeMobileMenu : () => setMobileMenuOpen(true)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div ref={mobileMenuRef} className="relative z-50 p-4 lg:hidden">
          <div className="relative z-10 mb-3 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className="text-sm font-semibold text-slate-700">Menu</span>
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="cursor-pointer rounded-full border border-slate-200 p-2 text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            {navItems.map((item) => {
              if (item.kind === 'anchor') {
                const isActive = isActiveNavItem(item)

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.href)}
                    className={`block w-full cursor-pointer rounded-2xl px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 hover:text-primary ${
                      isActive ? 'text-primary' : 'text-slate-600'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                )
              }

              const isOpen = activeDropdown === item.label
              const isActive = isOpen || isActiveNavItem(item)

              return (
                <div key={item.label} className="rounded-2xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    className="relative z-10 flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
                  >
                    <span className={`font-medium ${isActive ? 'text-primary' : ''}`}>
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="relative z-10 dropdown-scrollbar max-h-[60vh] overflow-y-auto border-t border-slate-200 p-3">
                      <div className="space-y-3">
                        {item.items.map((dropdownItem, index) => {
                          const currentImage = getRotatingImage(dropdownItem.image, index)
                          const showText = Boolean(
                            (dropdownItem.showTitle !== false && dropdownItem.title) ||
                            (dropdownItem.showDescription !== false && dropdownItem.description),
                          )
                          const cardClass = `dropdown-item-enter relative block overflow-hidden rounded-xl border ${
                            currentImage
                              ? 'border-slate-200 text-white'
                              : 'border-slate-200 bg-slate-50'
                          }`
                          const itemAnimationStyle = { animationDelay: `${index * 70}ms` }
                          const cardContent = (
                            <>
                              {currentImage ? (
                                <>
                                  <div className="relative aspect-video overflow-hidden">
                                    <Image
                                      src={currentImage}
                                      alt=""
                                      fill
                                      className="object-cover transition-transform duration-700 ease-in-out"
                                      sizes="100vw"
                                    />
                                  </div>
                                  {showText && <div className="px-3 py-3">
                                    {dropdownItem.showTitle !== false && <div className="font-semibold text-black">{dropdownItem.title}</div>}
                                    {dropdownItem.showDescription !== false && <p className="mt-1 text-sm leading-relaxed text-black">{dropdownItem.description}</p>}
                                  </div>}
                                </>
                              ) : (
                                showText && <div className="p-3">
                                  {dropdownItem.showTitle !== false && <div className="font-semibold text-primary">{dropdownItem.title}</div>}
                                  {dropdownItem.showDescription !== false && <p className="mt-1 text-sm leading-relaxed text-slate-600">{dropdownItem.description}</p>}
                                </div>
                            )}
                            {dropdownItem.href ? (
                              <div className="mt-auto flex w-full items-center justify-between border-t border-slate-100 px-4 py-3 text-sm font-semibold text-primary">
                                <span>Explore</span>
                                <ArrowUpRight className="h-4 w-4" />
                              </div>
                            ) : item.label !== 'Career' ? (
                              <button
                                type="button"
                                onClick={() => handleServiceConnect(dropdownItem.title)}
                                className="mt-auto flex w-full items-center justify-between border-t border-slate-100 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                              >
                                <span>Connect with us</span>
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </button>
                            ) : null}
                          </>
                          )

                          return dropdownItem.href ? (
                            <a
                              key={dropdownItem.title}
                              href={dropdownItem.href}
                              target={dropdownItem.href.startsWith('http') ? '_blank' : undefined}
                              rel={dropdownItem.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              onClick={(event) => handleExternalLinkClick(event, dropdownItem.href!)}
                              className={cardClass}
                              style={itemAnimationStyle}
                            >
                              {cardContent}
                            </a>
                          ) : (
                            <div key={dropdownItem.title} className={cardClass} style={itemAnimationStyle}>
                              {cardContent}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <Button
            onClick={handleConsultationClick}
            className="mt-4 w-full h-auto rounded-full bg-on-tertiary-container px-6 py-3 text-button font-button text-white transition-all duration-200 hover:-translate-y-0.5 hover:scale-[0.99] hover:bg-primary"
          >
            Book a Free Consulting Session
          </Button>
        </div>
      )}

      <FreeConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        initialTopic={consultationTopic}
      />
    </nav>
  )
}
