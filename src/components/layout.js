import React from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { StaticQuery, graphql } from 'gatsby'
import Depth3D from './Depth3D'

// Link-preview image (static/og-image.png, 1200x630). Crawlers need an absolute URL.
const OG_IMAGE = 'https://swaroop325.web.app/og-image.png'
const OG_ALT = 'Swaroop A.S, AI/ML Architect at Ingram Micro, Singapore'

const Layout = ({ children }) => {
  return (
    <StaticQuery
      query={graphql`
        query SiteTitleQuery {
          site {
            siteMetadata {
              title
              description
            }
          }
        }
      `}
      render={data => (
        <>
          <Helmet
            title={data.site.siteMetadata.title}
            meta={[
              { name: 'description', content: data.site.siteMetadata.description },
              { name: 'keywords', content: 'ai/ml architect, aws, genai, devops, cloud architecture, swaroop, singapore' },
              { name: 'twitter:card', content: 'summary_large_image' },
              { name: 'twitter:site', content: '@swaroop26390917' },
              { name: 'twitter:creator', content: '@swaroop26390917' },
              { name: 'twitter:title', content: 'Swaroop A.S - AI/ML Architect @ Ingram Micro' },
              { name: 'twitter:description', content: data.site.siteMetadata.description },
              { name: 'twitter:image', content: OG_IMAGE },
              { name: 'twitter:image:alt', content: OG_ALT },

              { property: 'og:title', content: 'Swaroop A.S - AI/ML Architect @ Ingram Micro' },
              { property: 'og:type', content: 'website' },
              { property: 'og:url', content: 'https://swaroop325.web.app/' },
              { property: 'og:description', content: data.site.siteMetadata.description },
              { property: 'og:image', content: OG_IMAGE },
              { property: 'og:image:width', content: '1200' },
              { property: 'og:image:height', content: '630' },
              { property: 'og:image:alt', content: OG_ALT },
              { property: 'og:site_name', content: 'Swaroop A.S Portfolio' },
            ]}
          >
            <html lang="en" />
            <style type="text/css">{`
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }

              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                background: #0a0a19;
                color: #ffffff;
                overflow-x: hidden;
              }

              html {
                scroll-behavior: smooth;
              }

              ::-webkit-scrollbar {
                width: 10px;
              }

              ::-webkit-scrollbar-track {
                background: #0a0a19;
              }

              ::-webkit-scrollbar-thumb {
                background: linear-gradient(180deg, #00d4ff, #00ff88);
                border-radius: 5px;
              }

              ::-webkit-scrollbar-thumb:hover {
                background: linear-gradient(180deg, #00b8e6, #00e673);
              }
            `}</style>
          </Helmet>
          <Depth3D />
          <div>{children}</div>
        </>
      )}
    />
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
