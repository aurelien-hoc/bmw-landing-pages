/**
 * Determine if window is an iframe or not
 */
export function inIframe () {
    try {
        return window.self !== window.top
    } catch (e) {
        return true
    }
}

/**
 * Determine if iframe has loaded its height
 */
export function iFrameIsLoaded () {
    return parentWindowHeight !== 0
}

/**
 * Determine if provided element if currently fully contained in viewport
 * Warning : 1 - For the iframe case, this only works when the layout file initiates
 *               the required variables.
 *           2 - It doesn't work before IframeResizer gets initiated (it doesn't matter
 *               for most casts since the iframe is sized after load anyway, not allowing
 *               to refresh a page on the same scroll level) - before that, returned value
 *               are 0 (see how ES6 modules are loaded - animated-text for example).
 *           3 - Iframe version of calculation may still have some unexpected behaviour,
 *               due to IframeResizer throttling data.
 */
export function isInViewport (elem) {

    let windowInnerHeight, windowInnerWidth, documentClientWidth, documentClientHeight,
        boundingTop, boundingLeft, boundingBottom, boundingRight,
        bounding = elem.getBoundingClientRect()

    if (inIframe()) {
        windowInnerHeight = parentWindowHeight
        windowInnerWidth = parentWindowWidth
        documentClientWidth = parentDocumentWidth
        documentClientHeight = parentDocumentHeight
        boundingTop = bounding.top - parentScroll + iframeOffsetTop
        boundingBottom = bounding.top - parentScroll + iframeOffsetTop
    } else {
        windowInnerHeight = window.innerHeight
        windowInnerWidth = window.innerWidth
        documentClientWidth = document.documentElement.clientWidth
        documentClientHeight = document.documentElement.clientHeight
        boundingTop = bounding.top
        boundingBottom = bounding.bottom
    }
    boundingLeft = bounding.left
    boundingRight = bounding.right
    return (
        boundingTop >= 0 &&
        boundingLeft >= 0 &&
        boundingBottom <= (windowInnerHeight || documentClientHeight) &&
        boundingRight <= (windowInnerWidth || documentClientWidth)
    )
}