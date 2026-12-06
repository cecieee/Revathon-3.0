import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { NAV_CTA, NAV_ITEMS } from '../data/navigation'
import './Navbar.css'

function isPopoverVisible(element) {
  if (!element) return false
  try {
    return element.matches(':popover-open')
  } catch {
    return element.classList.contains(':popover-open')
  }
}

function hidePopoverSafe(element, trigger, supportsPopover) {
  if (!element) return
  if (element.hasAttribute('popover') && supportsPopover) {
    try {
      if (element.matches(':popover-open')) element.hidePopover()
    } catch {
      // Ignore if already closed
    }
  } else if (!element.hasAttribute('popover')) {
    element.hidden = true
  }
  element.classList.remove(':popover-open')
  trigger?.setAttribute('aria-expanded', 'false')
}

function KineticLabel({ text }) {
  return (
    <span className="rev-slot">
      <span className="rev-slot-top" aria-hidden="true">
        {text}
      </span>
      <span className="rev-slot-bottom" aria-hidden="true">
        {text}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

/**
 * REV-A-THON 3.0 Navigation Bar.
 * Single semantic <nav> landmark with ResizeObserver-driven responsive collapse,
 * native Popover + CSS Anchor Positioning, anchor-positioned sliding indicator,
 * scroll-driven morphing, and reduced-motion/forced-colors support.
 */
export default function Navbar({ onNavigate }) {
  const headerRef = useRef(null)
  const innerRef = useRef(null)
  const menuBtnRef = useRef(null)
  const menuRef = useRef(null)
  const dropdownLiRef = useRef(null)
  const dropdownTriggerRef = useRef(null)
  const dropdownMenuRef = useRef(null)
  const progressFillRef = useRef(null)

  const isWideRef = useRef(false)
  const lastCollapsedWidthRef = useRef(0)
  const isHoverPreviewRef = useRef(false)
  const rafMeasureRef = useRef(0)

  const supportsPopover =
    typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype

  const closeMenus = useCallback(() => {
    isHoverPreviewRef.current = false
    hidePopoverSafe(
      dropdownMenuRef.current,
      dropdownTriggerRef.current,
      supportsPopover,
    )
    if (!isWideRef.current) {
      hidePopoverSafe(menuRef.current, menuBtnRef.current, supportsPopover)
    }
  }, [supportsPopover])

  const handleLinkActivate = useCallback(
    (event, item) => {
      closeMenus()
      if (item?.href?.startsWith('#')) {
        const targetId = item.href.slice(1)
        if (!document.getElementById(targetId) && menuRef.current) {
          const links = menuRef.current.querySelectorAll('a.rev-link[href^="#"]')
          links.forEach((link) => {
            const isMatch = link.getAttribute('href') === item.href
            link.classList.toggle('target-current', isMatch)
            link.setAttribute('aria-current', isMatch ? 'location' : 'false')
          })
        }
      }
      if (typeof onNavigate === 'function') {
        onNavigate(event, item)
      }
    },
    [closeMenus, onNavigate],
  )

  useLayoutEffect(() => {
    const header = headerRef.current
    const inner = innerRef.current
    const menuBtn = menuBtnRef.current
    const menu = menuRef.current
    const dropdownTrigger = dropdownTriggerRef.current
    const dropdown = dropdownMenuRef.current

    if (!header || !inner || !menuBtn || !menu || !dropdownTrigger || !dropdown) {
      return undefined
    }

    const syncLayout = (force = false) => {
      const currentWidth = header.getBoundingClientRect().width
      const currentlyWide = header.classList.contains('is-wide')

      if (
        !force &&
        !currentlyWide &&
        lastCollapsedWidthRef.current > 0 &&
        currentWidth <= lastCollapsedWidthRef.current
      ) {
        return
      }

      const wasMenuOpen =
        !currentlyWide &&
        menu.hasAttribute('popover') &&
        isPopoverVisible(menu)

      header.classList.add('is-measuring')
      header.classList.add('is-wide')
      menu.removeAttribute('popover')
      dropdown.setAttribute('popover', 'auto')
      dropdown.hidden = false

      const fits = inner.scrollWidth <= inner.clientWidth

      if (fits) {
        isWideRef.current = true
        lastCollapsedWidthRef.current = 0
        menuBtn.setAttribute('aria-expanded', 'false')
        dropdownTrigger.setAttribute(
          'aria-expanded',
          isPopoverVisible(dropdown) ? 'true' : 'false',
        )
      } else {
        isWideRef.current = false
        isHoverPreviewRef.current = false
        lastCollapsedWidthRef.current = currentWidth
        header.classList.remove('is-wide')
        menu.setAttribute('popover', 'auto')
        dropdown.removeAttribute('popover')
        dropdown.hidden = true
        dropdownTrigger.setAttribute('aria-expanded', 'false')

        if (wasMenuOpen) {
          if (supportsPopover) {
            try {
              menu.showPopover()
            } catch {
              // Ignore if top-layer cannot open
            }
          } else {
            menu.classList.add(':popover-open')
          }
          menuBtn.setAttribute('aria-expanded', 'true')
        } else {
          menuBtn.setAttribute('aria-expanded', 'false')
        }
      }

      cancelAnimationFrame(rafMeasureRef.current)
      rafMeasureRef.current = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    syncLayout(true)

    const observer = new ResizeObserver(() => syncLayout(false))
    observer.observe(header)
    observer.observe(menu)

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncLayout(true)
      })
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafMeasureRef.current)
      observer.disconnect()
    }
  }, [supportsPopover])

  useEffect(() => {
    const menuBtn = menuBtnRef.current
    const menu = menuRef.current
    const dropdownTrigger = dropdownTriggerRef.current
    const dropdown = dropdownMenuRef.current

    if (!menuBtn || !menu || !dropdownTrigger || !dropdown) return undefined

    const positionDropdownFallback = () => {
      if (CSS.supports('position-area', 'block-end')) return
      const triggerRect = dropdownTrigger.getBoundingClientRect()
      const menuRect = dropdown.getBoundingClientRect()
      const gap = 8

      let top = triggerRect.bottom + gap
      if (top + menuRect.height > window.innerHeight - gap) {
        top = Math.max(gap, triggerRect.top - menuRect.height - gap)
      }

      const maxLeft = Math.max(gap, window.innerWidth - menuRect.width - gap)
      const left = Math.min(Math.max(gap, triggerRect.left), maxLeft)

      dropdown.style.top = `${top}px`
      dropdown.style.left = `${left}px`
    }

    const onMenuToggle = (event) => {
      if (isWideRef.current) return
      menuBtn.setAttribute('aria-expanded', event.newState === 'open' ? 'true' : 'false')
    }

    const onDropdownToggle = (event) => {
      if (!isWideRef.current) return
      const isOpen = event.newState === 'open'
      dropdownTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
      if (isOpen) {
        positionDropdownFallback()
      } else {
        isHoverPreviewRef.current = false
        dropdown.style.top = ''
        dropdown.style.left = ''
      }
    }

    const onMenuBtnFallbackClick = () => {
      if (supportsPopover || isWideRef.current) return
      const open = menu.classList.toggle(':popover-open')
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
    }

    const onDropdownTriggerClick = (event) => {
      if (isWideRef.current) {
        if (isHoverPreviewRef.current) {
          event.preventDefault()
          isHoverPreviewRef.current = false
          dropdownTrigger.setAttribute('aria-expanded', 'true')
          return
        }
        if (!supportsPopover) {
          const open = dropdown.classList.toggle(':popover-open')
          dropdownTrigger.setAttribute('aria-expanded', open ? 'true' : 'false')
          if (open) positionDropdownFallback()
        }
        return
      }

      event.preventDefault()
      const nextHidden = !dropdown.hidden
      dropdown.hidden = nextHidden
      dropdownTrigger.setAttribute('aria-expanded', nextHidden ? 'false' : 'true')
    }

    menu.addEventListener('toggle', onMenuToggle)
    dropdown.addEventListener('toggle', onDropdownToggle)
    menuBtn.addEventListener('click', onMenuBtnFallbackClick)
    dropdownTrigger.addEventListener('click', onDropdownTriggerClick)

    return () => {
      menu.removeEventListener('toggle', onMenuToggle)
      dropdown.removeEventListener('toggle', onDropdownToggle)
      menuBtn.removeEventListener('click', onMenuBtnFallbackClick)
      dropdownTrigger.removeEventListener('click', onDropdownTriggerClick)
    }
  }, [supportsPopover])

  useEffect(() => {
    const li = dropdownLiRef.current
    const trigger = dropdownTriggerRef.current
    const dropdown = dropdownMenuRef.current
    if (!li || !trigger || !dropdown) return undefined

    const canHover = () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches

    const onPointerEnter = (event) => {
      if (!isWideRef.current || !canHover() || event.pointerType === 'touch') return
      if (!dropdown.hasAttribute('popover')) return

      if (!isPopoverVisible(dropdown)) {
        isHoverPreviewRef.current = true
        if (supportsPopover) {
          try {
            dropdown.showPopover({ source: trigger })
          } catch {
            try {
              dropdown.showPopover()
            } catch {
              // Ignore
            }
          }
        } else {
          dropdown.classList.add(':popover-open')
          trigger.setAttribute('aria-expanded', 'true')
        }
      }
    }

    const onPointerLeave = () => {
      if (!isWideRef.current || !isHoverPreviewRef.current) return
      isHoverPreviewRef.current = false
      hidePopoverSafe(dropdown, trigger, supportsPopover)
    }

    const onFocusOut = (event) => {
      if (!isWideRef.current) return
      if (event.relatedTarget && !li.contains(event.relatedTarget)) {
        isHoverPreviewRef.current = false
        hidePopoverSafe(dropdown, trigger, supportsPopover)
      }
    }

    li.addEventListener('pointerenter', onPointerEnter)
    li.addEventListener('pointerleave', onPointerLeave)
    li.addEventListener('focusout', onFocusOut)

    return () => {
      li.removeEventListener('pointerenter', onPointerEnter)
      li.removeEventListener('pointerleave', onPointerLeave)
      li.removeEventListener('focusout', onFocusOut)
    }
  }, [supportsPopover])

  useEffect(() => {
    const header = headerRef.current
    const menu = menuRef.current
    const progressFill = progressFillRef.current
    if (!header || !menu) return undefined

    const supportsScrollTimeline =
      CSS.supports('animation-timeline', 'scroll()') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onScroll = () => {
      const y = window.scrollY
      header.classList.toggle('is-scrolled', y > 20)

      if (!supportsScrollTimeline && progressFill) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const supportsScrollTargetGroup = CSS.supports('scroll-target-group: auto')
    const navLinks = Array.from(menu.querySelectorAll('a.rev-link[href^="#"]'))
    let cleanupScrollspy = () => {}

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const current = menu.querySelector('a.rev-link:target-current')
        const fallbackFirst =
          !current && window.scrollY < 80 ? navLinks[0] : null
        navLinks.forEach((link) => {
          const isFallback = link === fallbackFirst
          link.classList.toggle('target-current', isFallback)
          link.setAttribute(
            'aria-current',
            link === current || isFallback ? 'location' : 'false',
          )
        })
      }
      syncAriaCurrent()
      document.addEventListener('scrollend', syncAriaCurrent)
      cleanupScrollspy = () =>
        document.removeEventListener('scrollend', syncAriaCurrent)
    } else {
      const sectionIds = navLinks
        .map((link) => link.getAttribute('href')?.slice(1))
        .filter(Boolean)
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)

      if (sections.length > 0) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return
              const activeId = entry.target.getAttribute('id')
              navLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${activeId}`
                link.classList.toggle('target-current', isActive)
                link.setAttribute('aria-current', isActive ? 'location' : 'false')
              })
            })
          },
          { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
        )

        sections.forEach((section) => observer.observe(section))
        cleanupScrollspy = () => observer.disconnect()
      } else if (navLinks[0]) {
        navLinks[0].classList.add('target-current')
        navLinks[0].setAttribute('aria-current', 'location')
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      cleanupScrollspy()
    }
  }, [])

  return (
    <header ref={headerRef} className="rev-header">
      <div className="rev-bar">
        <div ref={innerRef} className="rev-bar-inner">
          <a
            href="#home"
            className="rev-brand"
            onClick={(event) => handleLinkActivate(event, { id: 'home', href: '#home' })}
          >
            <span className="rev-wordmark">
              <span>REV-A-THON</span>
              <span className="rev-wordmark-version">3.0</span>
            </span>
          </a>

          <nav className="rev-nav" aria-label="Primary">
            <button
              ref={menuBtnRef}
              className="rev-menu-btn"
              type="button"
              popoverTarget="rev-site-menu"
              popoverTargetAction="toggle"
              aria-controls="rev-site-menu"
              aria-expanded="false"
            >
              <span className="rev-bars" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Menu</span>
            </button>

            <ul ref={menuRef} id="rev-site-menu" className="rev-site-menu">
              {NAV_ITEMS.map((item) => {
                if (item.children) {
                  return (
                    <li
                      key={item.id}
                      ref={dropdownLiRef}
                      className="rev-item rev-nav-dropdown"
                    >
                      <button
                        ref={dropdownTriggerRef}
                        className="rev-dropdown-trigger"
                        type="button"
                        aria-expanded="false"
                        aria-controls="rev-editions-menu"
                        popoverTarget="rev-editions-menu"
                      >
                        <KineticLabel text={item.label} />
                        <svg
                          className="rev-chevron"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 6L8 10L12 6"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <ul
                        ref={dropdownMenuRef}
                        id="rev-editions-menu"
                        className="rev-dropdown-list"
                      >
                        {item.children.map((subItem) => (
                          <li key={subItem.id}>
                            <a
                              href={subItem.href}
                              target={subItem.external ? '_blank' : undefined}
                              rel={subItem.external ? 'noreferrer' : undefined}
                              className="rev-sub-link"
                              onClick={(event) => handleLinkActivate(event, subItem)}
                            >
                              <span>{subItem.label}</span>
                              <span className="rev-sub-arrow" aria-hidden="true">
                                {subItem.external ? '↗' : '→'}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                }

                return (
                  <li key={item.id} className="rev-item">
                    <a
                      href={item.href}
                      className="rev-link"
                      onClick={(event) => handleLinkActivate(event, item)}
                    >
                      <KineticLabel text={item.label} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <a
            href={NAV_CTA.href}
            className="rev-cta"
            onClick={(event) => handleLinkActivate(event, NAV_CTA)}
          >
            <span className="rev-cta-label">
              <KineticLabel text={NAV_CTA.label} />
            </span>
          </a>
        </div>

        <div className="rev-progress-track" aria-hidden="true">
          <div ref={progressFillRef} className="rev-progress-fill" />
        </div>
      </div>
    </header>
  )
}
