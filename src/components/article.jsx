//import imgCurrency from './images/image-currency.jpg'
//import imgConfetti from './images/image-confetti.jpg'
//import imgPlane from './images/image-plane.jpg'
//import imgFood from './images/image-resturant.jpg'

export default function Article() {

    const articleCards = [
        {
            image: './images/image-currency.jpg',
            alt: 'images with different forms of currencies',
            author: 'By Claire Robinson',
            title: 'Receive money in any currency with no fees',
            text: 'The world is getting smaller and we\'re becomming more mobile. So why should you be forced to only receive money in a single ...',
        },

        {
            image: './images/image-restaurant.jpg',
            alt: 'image of a person eating at a resturant',
            author: 'By Wilson Hutton',
            title: 'Treat yourself without worrying about money',
            text: 'Our simple budgeting feature allows you to separate out your spending andd set realistic limits each month. That means you ...',
        },

        {
            image: './images/image-plane.jpg',
            alt: 'image of an airplane flying in the sky',
            author: 'By Wilson Hutton',
            title: 'Take your Easybank card wherever you go',
            text: 'We want you to enjoy your travels. This is why we don\'t charge any fees on purchases while you\'re abroad. We\'ll even ...'
        },

        {
            image: './images/image-confetti.jpg',
            alt: 'image of confetti being thrown in the air at a celebration',
            author: 'By Claire Robinson',
            title: 'Our invite-only Beta accounts are now live!',
            text: 'After a lot of hard work by the whole team, we\'re excited to launch our closed beta. It\'s easy to request an invite through ...'
        }
    ]

    return(
        <section className="article-section">
           <h2 className="article-heading">Latest Articles</h2>
           
           <div className="article-cards-container">    
                {articleCards.map((card) => (
                    <div className="article-cards">
                        <img src= {card.image}
                                alt= {card.alt}
                            />
                            <div className="article-card-text">
                                <p className="article-author">{card.author}</p>
                                <h3>{card.title}</h3>
                                <p>{card.text}</p>
                            </div> 
                    </div>
                ))}
           </div>
        </section>
    )
}