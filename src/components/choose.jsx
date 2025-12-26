//import iconOnline from './images/icon-online.svg'
//import iconBudget from './images/icon-budgeting.svg'
//import iconOnboard from './images/icon-onboarding.svg'
//import iconApi from './images/icon-api.svg'

export default function Choose() {

    const chooseCards = [ 
        {
            icon: './images/icon-online.svg',
            alt: 'image with credit/debit cards to signify online banking',
            title: 'Online Banking',
            text: 'Our modern web and mobile applications allow you to keeps track of your finances wherever you are in the world.'
        },

        {
            icon: './images/icon-budgeting.svg',
            alt: 'image with a calculator and dollar sign to signify budgeting and calculations',
            title: 'Simple Budgeting',
            text: 'See exactly where your money goes each month. Receive notifications when you\'re close to hitting your limits.',
        },
        
        {
            icon: './images/icon-onboarding.svg',
            alt: 'image with a person and a checkmark to signify easy onboarding',
            title: 'Fast Onboarding',
            text: 'We don\'t do branches. Open your account in minutes online and start taking control of your finances right away.',
        },

        {
          icon: './images/icon-api.svg',
          alt: 'image with code brackets to signify API interaction',
          title: 'Open API',
          text: 'Manage your savings, investments, pension and much more from one account. Tracking your money has never been easier.',  
        }
    ]

    return(
        <section className="choose-section">
            <div className="choose-heading">
                <h2>Why choose Digitalbank?</h2>
                <p>We leverage Open Banking to turn your bank account
                    into your financial hub. Control your finances like never before.
                </p>
            </div>
            <div className="choose-cards">
                {chooseCards.map((card) => (
                    <div className="choose-card">
                        <img src= {card.icon}
                            alt={card.alt} 
                        />
                        <h3>{card.title}</h3>
                        <p>
                            {card.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}