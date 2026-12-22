import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { NAV_CTA, NAV_ITEMS } from '../data/navigation'
import './Navbar.css'

const HIDDEN_ACCENTS = ['#ef233c', '#2b8cff', '#d6f700', '#5cd618']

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
  const hoveredItemRef = useRef(null)
  const hoverCloseTimerRef = useRef(0)
  const dropdownFallbackCloseTimerRef = useRef(0)
  const rafMeasureRef = useRef(0)
  const syncIndicatorRef = useRef(() => {})

  const supportsPopover =
    typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype

  const closeMenus = useCallback(() => {
    clearTimeout(hoverCloseTimerRef.current)
    clearTimeout(dropdownFallbackCloseTimerRef.current)
    isHoverPreviewRef.current = false
    const dropdown = dropdownMenuRef.current
    if (dropdown) {
      dropdown.removeAttribute('data-closing')
      dropdown.style.maxBlockSize = ''
    }
    hidePopoverSafe(
      dropdown,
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
          syncIndicatorRef.current()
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
        dropdown.removeAttribute('data-closing')
        dropdown.style.maxBlockSize = ''
        dropdown.inert = false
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
        dropdown.inert = true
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
        syncIndicatorRef.current()
      })
    }

    syncLayout(true)

    const observer = new ResizeObserver((entries) => {
      const onlyNarrowMenu = entries.every(
        (entry) => entry.target === menu && !isWideRef.current,
      )
      if (onlyNarrowMenu) return
      syncLayout(false)
    })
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
        requestAnimationFrame(positionDropdownFallback)
      } else {
        isHoverPreviewRef.current = false
        dropdown.style.top = ''
        dropdown.style.left = ''
      }
    }

    const onViewportChangeFallback = () => {
      if (!isWideRef.current || !isPopoverVisible(dropdown)) return
      positionDropdownFallback()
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
      const supportsInterpolate = CSS.supports('interpolate-size', 'allow-keywords')
      const isClosing = !dropdown.hidden && !dropdown.hasAttribute('data-closing')

      if (supportsInterpolate) {
        dropdown.hidden = isClosing
        dropdown.inert = isClosing
        dropdownTrigger.setAttribute('aria-expanded', isClosing ? 'false' : 'true')
        return
      }

      clearTimeout(dropdownFallbackCloseTimerRef.current)
      if (isClosing) {
        dropdown.style.maxBlockSize = `${dropdown.scrollHeight}px`
        dropdown.getBoundingClientRect()
        dropdown.setAttribute('data-closing', '')
        dropdown.inert = true
        dropdown.style.maxBlockSize = '0px'
        dropdownTrigger.setAttribute('aria-expanded', 'false')
        dropdownFallbackCloseTimerRef.current = window.setTimeout(() => {
          dropdown.removeAttribute('data-closing')
          dropdown.hidden = true
          dropdown.style.maxBlockSize = ''
        }, 320)
      } else {
        dropdown.removeAttribute('data-closing')
        dropdown.hidden = false
        dropdown.inert = false
        dropdown.style.maxBlockSize = '0px'
        dropdown.getBoundingClientRect()
        dropdown.style.maxBlockSize = `${dropdown.scrollHeight}px`
        dropdownTrigger.setAttribute('aria-expanded', 'true')
        dropdownFallbackCloseTimerRef.current = window.setTimeout(() => {
          dropdown.style.maxBlockSize = ''
        }, 300)
      }
    }

    menu.addEventListener('toggle', onMenuToggle)
    dropdown.addEventListener('toggle', onDropdownToggle)
    menuBtn.addEventListener('click', onMenuBtnFallbackClick)
    dropdownTrigger.addEventListener('click', onDropdownTriggerClick)
    window.addEventListener('scroll', onViewportChangeFallback, { passive: true })
    window.addEventListener('resize', onViewportChangeFallback, { passive: true })

    return () => {
      menu.removeEventListener('toggle', onMenuToggle)
      dropdown.removeEventListener('toggle', onDropdownToggle)
      menuBtn.removeEventListener('click', onMenuBtnFallbackClick)
      dropdownTrigger.removeEventListener('click', onDropdownTriggerClick)
      window.removeEventListener('scroll', onViewportChangeFallback)
      window.removeEventListener('resize', onViewportChangeFallback)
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

    const openHoverPreview = (event) => {
      if (!isWideRef.current || !canHover() || event.pointerType === 'touch') return
      if (!dropdown.hasAttribute('popover')) return
      clearTimeout(hoverCloseTimerRef.current)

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

    const scheduleHoverClose = () => {
      if (!isWideRef.current || !isHoverPreviewRef.current) return
      clearTimeout(hoverCloseTimerRef.current)
      hoverCloseTimerRef.current = window.setTimeout(() => {
        if (!isWideRef.current || !isHoverPreviewRef.current) return
        if (li.matches(':hover') || dropdown.matches(':hover')) return
        isHoverPreviewRef.current = false
        hidePopoverSafe(dropdown, trigger, supportsPopover)
      }, 120)
    }

    const onDropdownEnter = () => {
      if (!isWideRef.current) return
      clearTimeout(hoverCloseTimerRef.current)
    }

    const onFocusOut = (event) => {
      if (!isWideRef.current) return
      if (event.relatedTarget && !li.contains(event.relatedTarget)) {
        clearTimeout(hoverCloseTimerRef.current)
        isHoverPreviewRef.current = false
        hidePopoverSafe(dropdown, trigger, supportsPopover)
      }
    }

    li.addEventListener('pointerenter', openHoverPreview)
    li.addEventListener('pointerleave', scheduleHoverClose)
    dropdown.addEventListener('pointerenter', onDropdownEnter)
    dropdown.addEventListener('pointerleave', scheduleHoverClose)
    li.addEventListener('focusout', onFocusOut)

    return () => {
      clearTimeout(hoverCloseTimerRef.current)
      li.removeEventListener('pointerenter', openHoverPreview)
      li.removeEventListener('pointerleave', scheduleHoverClose)
      dropdown.removeEventListener('pointerenter', onDropdownEnter)
      dropdown.removeEventListener('pointerleave', scheduleHoverClose)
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

    const navLinks = Array.from(menu.querySelectorAll('a.rev-link[href^="#"]'))
    const navItems = Array.from(menu.querySelectorAll(':scope > .rev-item:not(.rev-item-cta)'))

    const syncIndicator = () => {
      if (!isWideRef.current) {
        menu.style.setProperty('--rev-ind-opacity', '0')
        return
      }

      const hoveredItem = hoveredItemRef.current
      const activeItem =
        hoveredItem ||
        menu
          .querySelector(
            '.rev-link:is(.target-current, [aria-current="location"], [aria-current="page"])',
          )
          ?.closest('.rev-item')

      const targetEl = activeItem?.querySelector(':scope > .rev-link, :scope > .rev-dropdown-trigger')
      if (!targetEl) {
        menu.style.setProperty('--rev-ind-opacity', '0')
        menu.style.removeProperty('--rev-ind-color')
        menu.style.removeProperty('--rev-ind-glow')
        return
      }

      if (hoveredItem?.dataset.accentColor) {
        menu.style.setProperty('--rev-ind-color', hoveredItem.dataset.accentColor)
        menu.style.setProperty('--rev-ind-glow', hoveredItem.dataset.accentColor)
      } else {
        menu.style.removeProperty('--rev-ind-color')
        menu.style.removeProperty('--rev-ind-glow')
      }

      const menuRect = menu.getBoundingClientRect()
      const targetRect = targetEl.getBoundingClientRect()
      const cs = getComputedStyle(targetEl)
      const padLeft = parseFloat(cs.paddingLeft) || 0
      const padRight = parseFloat(cs.paddingRight) || 0

      const x = targetRect.left - menuRect.left + padLeft
      const width = Math.max(0, targetRect.width - padLeft - padRight)

      menu.style.setProperty('--rev-ind-x', `${x.toFixed(2)}px`)
      menu.style.setProperty('--rev-ind-w', `${width.toFixed(2)}px`)
      menu.style.setProperty('--rev-ind-opacity', width > 0 ? '1' : '0')
    }

    syncIndicatorRef.current = syncIndicator

    const setActiveLink = (activeLink) => {
      navLinks.forEach((link) => {
        const isActive = link === activeLink
        link.classList.toggle('target-current', isActive)
        link.setAttribute('aria-current', isActive ? 'location' : 'false')
      })
      syncIndicator()
    }

    const updateScrollSpy = () => {
      const targets = navLinks
        .map((link) => {
          const id = link.getAttribute('href')?.slice(1)
          const el = id ? document.getElementById(id) : null
          return el ? { link, el } : null
        })
        .filter(Boolean)

      if (targets.length === 0) {
        if (navLinks[0]) setActiveLink(navLinks[0])
        return
      }

      // Sort by visual top so nested wrappers (e.g. #home wrapping the page)
      // yield to more specific inner sections once scrolled into view, and reclaim active state on scroll up.
      targets.sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top)
      const headerHeight = header.getBoundingClientRect().height
      const threshold = headerHeight + Math.min(180, window.innerHeight * 0.24)
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4

      let active = targets[0].link
      for (const { link, el } of targets) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= threshold || (atBottom && rect.top < window.innerHeight)) {
          active = link
        }
      }

      setActiveLink(active)
    }

    let scrollRaf = 0
    const onScroll = () => {
      const y = window.scrollY
      header.classList.toggle('is-scrolled', y > 20)

      if (!supportsScrollTimeline && progressFill) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`
      }

      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0
          updateScrollSpy()
        })
      }
    }

    const onItemPointerEnter = (event) => {
      if (!isWideRef.current) return
      hoveredItemRef.current = event.currentTarget
      syncIndicator()
    }

    const onItemPointerLeave = () => {
      hoveredItemRef.current = null
      syncIndicator()
    }

    navItems.forEach((item) => {
      item.addEventListener('pointerenter', onItemPointerEnter)
      item.addEventListener('pointerleave', onItemPointerLeave)
    })

    updateScrollSpy()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateScrollSpy, { passive: true })

    return () => {
      cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateScrollSpy)
      navItems.forEach((item) => {
        item.removeEventListener('pointerenter', onItemPointerEnter)
        item.removeEventListener('pointerleave', onItemPointerLeave)
      })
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
              aria-label="Toggle navigation menu"
            >
              <span className="rev-bars" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>

            <ul ref={menuRef} id="rev-site-menu" className="rev-site-menu">
              <li className="rev-drawer-head">
                <span className="rev-drawer-kicker">MENU</span>
                <button
                  type="button"
                  className="rev-drawer-close"
                  aria-label="Close menu"
                  onClick={closeMenus}
                >
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="square"
                    />
                  </svg>
                </button>
              </li>
              {NAV_ITEMS.map((item, index) => {
                const accentColor = HIDDEN_ACCENTS[index % HIDDEN_ACCENTS.length]

                if (item.children) {
                  return (
                    <li
                      key={item.id}
                      ref={dropdownLiRef}
                      data-accent-color={accentColor}
                      style={{ '--rev-item-accent': accentColor }}
                      className="rev-item rev-item-nav rev-nav-dropdown"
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
                  <li
                    key={item.id}
                    data-accent-color={accentColor}
                    style={{ '--rev-item-accent': accentColor }}
                    className="rev-item rev-item-nav"
                  >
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
              <li className="rev-item rev-item-cta">
                <a
                  href={NAV_CTA.href}
                  target={NAV_CTA.external ? '_blank' : undefined}
                  rel={NAV_CTA.external ? 'noopener noreferrer' : undefined}
                  aria-label={NAV_CTA.external ? `${NAV_CTA.label} (opens in a new tab)` : undefined}
                  className="rev-cta rev-cta-mobile"
                  onClick={(event) => handleLinkActivate(event, NAV_CTA)}
                >
                  <span className="rev-cta-label">{NAV_CTA.label}</span>
                  <span className="rev-cta-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <p className="rev-drawer-tag">REVERSE · RETHINK · REBUILD</p>
              </li>
            </ul>
          </nav>

          <a
            href={NAV_CTA.href}
            target={NAV_CTA.external ? '_blank' : undefined}
            rel={NAV_CTA.external ? 'noopener noreferrer' : undefined}
            aria-label={NAV_CTA.external ? `${NAV_CTA.label} (opens in a new tab)` : undefined}
            className="rev-cta rev-cta-desktop"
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
