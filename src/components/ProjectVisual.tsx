import type { ProjectArt } from '../data/projects'

type ProjectVisualProps = {
  art: ProjectArt
}

export function ProjectVisual({ art }: ProjectVisualProps) {
  switch (art) {
    case 'meet':
      return (
        <div className="project-visual visual-meet">
          <div className="video-tile video-main"><span className="avatar-shape" /><span className="video-caption" /></div>
          <div className="video-tile video-side"><span className="avatar-shape" /><span className="video-caption" /></div>
          <div className="video-controls"><i /><i /><i /><i /></div>
        </div>
      )
    case 'player':
      return (
        <div className="project-visual visual-player">
          <div className="player-screen"><span className="play-button" /><span className="player-glint" /></div>
          <div className="player-controls"><span /><i /><span /></div>
          <div className="player-lines"><i /><i /><i /></div>
        </div>
      )
    case 'matchup':
      return (
        <div className="project-visual visual-matchup">
          <div className="match-card match-card-back"><span>8</span><b>♣</b></div>
          <div className="match-card match-card-front"><span>A</span><b>♠</b></div>
          <span className="match-spark" />
        </div>
      )
    case 'instatrack':
      return (
        <div className="project-visual visual-instatrack">
          <div className="social-phone">
            <div className="social-stories"><i /><i /><i /><i /></div>
            <div className="social-photo"><span /></div>
            <div className="social-lines"><i /><i /></div>
          </div>
          <div className="social-side-card"><i /><i /><i /></div>
        </div>
      )
    case 'sahil':
      return (
        <div className="project-visual visual-sahil">
          <div className="food-plate"><span className="food-noodles" /><span className="food-garnish" /></div>
          <span className="food-chopstick chopstick-one" />
          <span className="food-chopstick chopstick-two" />
          <span className="food-steam steam-one" />
          <span className="food-steam steam-two" />
        </div>
      )
    case 'gilink':
      return (
        <div className="project-visual visual-gilink">
          <div className="link-file"><i /><i /><i /></div>
          <span className="chain-loop chain-one" />
          <span className="chain-loop chain-two" />
          <span className="download-line" />
        </div>
      )
    case 'vibekart':
      return (
        <div className="project-visual visual-vibekart">
          <div className="shop-product product-one"><span /><i /></div>
          <div className="shop-product product-two"><span /><i /></div>
          <div className="shop-product product-three"><span /><i /></div>
          <div className="shop-cart"><i /><span /></div>
        </div>
      )
    case 'aief':
      return (
        <div className="project-visual visual-aief">
          <div className="quiz-board">
            <span className="quiz-progress" />
            <i /><i /><i /><i />
          </div>
          <div className="quiz-side"><i /><i /><i /></div>
        </div>
      )
    case 'teenpatti':
      return (
        <div className="project-visual visual-teenpatti">
          <div className="patti-table" />
          <div className="patti-card patti-back"><span>K</span><b>♦</b></div>
          <div className="patti-card patti-front"><span>A</span><b>♥</b></div>
          <span className="patti-chip chip-one" />
          <span className="patti-chip chip-two" />
        </div>
      )
    case 'cbt':
      return (
        <div className="project-visual visual-cbt">
          <div className="exam-panel">
            <span className="exam-progress" />
            <i className="exam-question" />
            <i className="exam-question short" />
            <div className="exam-options"><i /><i /><i /><i /></div>
          </div>
          <div className="exam-sidebar"><i /><i /><i /><i /><i /><i /></div>
        </div>
      )
    case 'kingoftricks':
      return (
        <div className="project-visual visual-king">
          <div className="king-table" />
          <div className="king-card king-north"><span>K</span><b>♠</b></div>
          <div className="king-card king-east"><span>Q</span><b>♣</b></div>
          <div className="king-card king-south"><span>J</span><b>♦</b></div>
          <div className="king-card king-west"><span>A</span><b>♥</b></div>
        </div>
      )
    case 'gione':
      return (
        <div className="project-visual visual-gione">
          <div className="assistant-orbit"><span>GI</span></div>
          <div className="assistant-panel">
            <i className="assistant-line" />
            <i className="assistant-line short" />
            <i className="assistant-reply" />
            <i className="assistant-line medium" />
          </div>
          <span className="assistant-star star-one" />
          <span className="assistant-star star-two" />
        </div>
      )
  }
}
