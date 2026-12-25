import { ref } from 'vue'

const translations = {
    tl: {
        Home: 'Tahanan',
        Services: 'Mga serbisyo',
        'How it works': 'Paano ito gumagana',
        FAQ: 'Mga tanong',
        Contact: 'Makipag-ugnayan',
        'Get assistance': 'Humingi ng tulong',
        'Sign Up': 'Mag-sign up',
        'Search services': 'Maghanap ng serbisyo',
        'No services found.': 'Walang nahanap na serbisyo.',
        'Change language': 'Palitan ang wika',
        'Choose language': 'Pumili ng wika',
        'Open menu': 'Buksan ang menu',
        'Close menu': 'Isara ang menu',
        'Quick links': 'Mabilisang link',
        'Legal compliance': 'Mga legal na detalye',
        'Business legitimacy': 'Pagkakakilanlan ng negosyo',
        'Registered name': 'Rehistradong pangalan',
        'DTI / SEC registration no.': 'Numero ng rehistro sa DTI / SEC',
        'BIR TIN': 'BIR TIN',
        'Mayor’s permit no.': 'Numero ng permit ng alkalde',
        'Surety partner': 'Katuwang na surety',
        'Office address': 'Address ng opisina',
        'Privacy Policy': 'Patakaran sa privacy',
        'Terms of Service': 'Mga tuntunin ng serbisyo',
        'Refund Policy': 'Patakaran sa refund',
        Disclaimer: 'Paalala',
        'Assistance for notarization, cash bond, and surety bond requests.':
            'Tulong para sa mga kahilingan sa notaryo, cash bond, at surety bond.',
        'Business registration details available upon request.':
            'Maaaring hingin ang mga detalye ng rehistro ng negosyo.',
        'eBail is not a court. Bail approval and notarization remain subject to the court, the surety company, and a commissioned notary public.':
            'Hindi korte ang eBail. Nakasalalay pa rin sa korte ang pag-apruba ng piyansa, at sa kompanya ng surety at notaryong may komisyon ang mga pasya tungkol sa kani-kanilang serbisyo.',
        'Bail bonds and notary, ': 'Piyansa at notaryo, ',
        'made clear from the start': 'malinaw mula sa simula',
        '.': '.',
        'Know your requirements, your options, and your next step for notarization, cash bond, and surety bond.':
            'Alamin ang mga kailangan, pagpipilian, at susunod na hakbang para sa notaryo, cash bond, at surety bond.',
        'Start a request': 'Magsimula ng kahilingan',
        'See services': 'Tingnan ang mga serbisyo',
        'Popular services': 'Mga patok na serbisyo',
        'Piliin ang kailangan mo at tingnan kung ano ang dapat ihanda.':
            'Choose the service you need and see what to prepare.',
        Notarization: 'Pagpapanotaryo',
        'Cash bond': 'Cash bond',
        'Surety bond': 'Surety bond',
        'Affidavits, SPA, deeds, and other documents prepared and checked before you see the notary.':
            'Paghahanda at pagsusuri ng affidavit, SPA, kasulatan, at iba pang dokumento bago humarap sa notaryo.',
        'Guidance on posting bail in cash with the proper court, from the order to the official receipt.':
            'Gabay sa pagdeposito ng cash bail sa tamang korte, mula sa utos hanggang sa opisyal na resibo.',
        'Assistance in applying through an accredited surety company when paying the full amount is not practical.':
            'Tulong sa pag-aaplay sa accredited surety company kung hindi praktikal na bayaran ang buong halaga.',
        'See requirements': 'Tingnan ang mga kailangan',
        'How it works': 'Paano ito gumagana',
        'Tatlong hakbang. Mas malinaw na susunod na gagawin.':
            'Three steps. A clearer path to what comes next.',
        'Magsimula sa serbisyong kailangan mo, maghanda ng mahahalagang detalye, at ipadala ang request.':
            'Start with the service you need, prepare the important details, and send your request.',
        'Piliin ang serbisyo': 'Choose a service',
        'Tukuyin kung kailangan mo ng notarization, cash bond, o surety bond.':
            'Identify whether you need notarization, a cash bond, or a surety bond.',
        'Ihanda ang detalye': 'Prepare the details',
        'Tingnan ang checklist at ihanda ang mga dokumentong may kaugnayan sa request mo.':
            'Check the list and prepare the documents related to your request.',
        'Ipadala ang request': 'Send your request',
        'Ibahagi ang iyong contact details at mensahe para masimulan ang pakikipag-ugnayan.':
            'Share your contact details and message so we can begin communicating.',
        'Ang requirements at approval ay nakadepende pa rin sa korte, surety company, o notary public.':
            'Requirements and approval still depend on the court, surety company, or notary public.',
        'Piyansa at notaryo, ipinaliwanag nang simple': 'Bail and notarization, explained simply',
        'Nakakalito ang proseso, lalo na kung unang beses. Nandito ang eBail para tulungan kang maghanda bago ka kumilos.':
            'The process can be confusing, especially the first time. eBail is here to help you prepare before you take action.',
        'Malinaw na requirements': 'Clear requirements',
        'Alam mo kung ano ang dadalhin bago ka pumunta.': 'Know what to bring before you go.',
        'Tapat na paliwanag': 'Straightforward explanations',
        'Ang korte, surety company, at notary public pa rin ang nagdedesisyon.':
            'The court, surety company, and notary public still make their own decisions.',
        'Gabay sa bawat serbisyo': 'Guidance for each service',
        'Notaryo, cash bond, at surety bond sa iisang lugar.':
            'Notarization, cash bond, and surety bond information in one place.',
        'Frequently asked': 'Mga madalas itanong',
        'Frequently Asked Questions.': 'Mga madalas itanong.',
        'Ano ang pagkakaiba ng cash bond at surety bond?':
            'What is the difference between a cash bond and a surety bond?',
        'Sa cash bond, ang buong halaga ng piyansa ang idinedeposito. Sa surety bond, isang accredited surety company ang gumagarantiya kapalit ng premium.':
            'With a cash bond, the full bail amount is deposited. With a surety bond, an accredited surety company guarantees the bail in exchange for a premium.',
        'Lahat ba ng kaso ay puwedeng magpiyansa?': 'Can bail be posted in every case?',
        'Hindi. Depende ito sa kaso at sa desisyon ng korte. Magpakonsulta muna sa abogado.':
            'No. It depends on the case and the court’s decision. Consult a lawyer first.',
        'Puwede bang magpa-notaryo kahit wala ako?': 'Can a document be notarized if I am not present?',
        'Kailangan ang pagharap ng pumipirma sa notary, personal man o sa paraang pinahihintulutan ng Supreme Court rules.':
            'The signer must appear before the notary, in person or through a method allowed by Supreme Court rules.',
        Contact: 'Makipag-ugnayan',
        'Simulan natin ang request mo.': 'Let’s start your request.',
        'Ibahagi kung anong serbisyo ang kailangan mo. Ihanda ang mga detalye para mas malinaw ang susunod na hakbang.':
            'Tell us which service you need. Prepare the details so the next step is clear.',
        'Bago magpadala': 'Before you send',
        'Bubuksan ng form ang email app mo para ipadala ang mensahe. Huwag isama ang sensitibong detalye ng kaso.':
            'The form opens your email app to send the message. Do not include sensitive case details.',
        Name: 'Pangalan',
        'Mobile or email': 'Numero ng cellphone o email',
        Service: 'Serbisyo',
        'How can we help?': 'Paano kami makakatulong?',
        'Send request by email': 'Ipadala ang kahilingan sa email',
        'Your next step': 'Ang susunod mong hakbang',
        'Simulan sa tamang serbisyo. Ihanda ang kailangan.':
            'Start with the right service. Prepare what you need.',
        'Tingnan ang service details at requirements, o ipadala ang request mo kung handa ka nang magtanong.':
            'Review service details and requirements, or send a request if you are ready to ask a question.',
        'View services': 'Tingnan ang mga serbisyo',
        'Welcome back': 'Maligayang pagbabalik',
        'Your next step, made clearer.': 'Mas malinaw na ang susunod mong hakbang.',
        'Sign in to continue to your eBail account. Need to check what to prepare? Explore the service guides anytime.':
            'Mag-sign in para magpatuloy sa iyong eBail account. Alamin muna ang mga ihahanda? Tingnan ang mga gabay sa serbisyo anumang oras.',
        'Service guides': 'Mga gabay sa serbisyo',
        'Notarization, cash bond, and surety bond information—organized to help you understand the next steps.':
            'Impormasyon tungkol sa notaryo, cash bond, at surety bond—nakaayos para masundan mo ang mga susunod na hakbang.',
        'Browse services': 'Tingnan ang mga serbisyo',
        'Your eBail account': 'Iyong eBail account',
        'Log in': 'Mag-log in',
        'Enter your account details to continue.': 'Ilagay ang detalye ng iyong account para magpatuloy.',
        Email: 'Email',
        Password: 'Password',
        'Enter your password': 'Ilagay ang iyong password',
        'Remember me': 'Tandaan ako',
        'Forgot password?': 'Nakalimutan ang password?',
        'Wala ka pang account?': 'Wala ka pang account?',
        Register: 'Magrehistro',
        'Need help?': 'Kailangan mo ba ng tulong?',
        'Contact our team': 'Makipag-ugnayan sa aming team',
        'Create an account': 'Gumawa ng account',
        'Start with a clearer plan.': 'Magsimula sa mas malinaw na plano.',
        'Set up your eBail account to continue. You can review the service guides to learn what to prepare for your request.':
            'Gumawa ng eBail account para magpatuloy. Suriin ang mga gabay sa serbisyo para malaman ang ihahanda sa iyong kahilingan.',
        'Before you begin': 'Bago ka magsimula',
        'Use contact details you can access.': 'Gumamit ng contact details na maa-access mo.',
        'Choose a strong, private password.': 'Pumili ng matibay at pribadong password.',
        'Read the terms and privacy policy.': 'Basahin ang mga tuntunin at patakaran sa privacy.',
        'Create your account': 'Gumawa ng account',
        'Fill in your details to get started.': 'Ilagay ang iyong mga detalye para makapagsimula.',
        'Full name': 'Buong pangalan',
        'Your full name': 'Buong pangalan mo',
        'Mobile number': 'Numero ng cellphone',
        'Your mobile number': 'Numero ng cellphone mo',
        'you@example.com': 'ikaw@example.com',
        'Create a password': 'Gumawa ng password',
        'Confirm password': 'Kumpirmahin ang password',
        'Repeat password': 'Ulitin ang password',
        'I agree to the ': 'Sumasang-ayon ako sa ',
        ' and ': ' at sa ',
        'Terms of Service': 'Mga Tuntunin ng Serbisyo',
        'Privacy Policy': 'Patakaran sa Privacy',
        'May account ka na?': 'May account ka na?',
        'Administrator portal': 'Portal ng administrador',
        'Manage service requests in one place.': 'Pamahalaan ang mga kahilingan sa serbisyo sa iisang lugar.',
        'This sign-in is for authorized eBail administrators.':
            'Para lamang ito sa mga awtorisadong administrador ng eBail.',
        'Admin log in': 'Pag-login ng administrador',
        'Sign in with your administrator credentials.':
            'Mag-sign in gamit ang iyong mga kredensyal bilang administrador.',
        'Admin email': 'Email ng administrador',
        'Log in as admin': 'Mag-login bilang administrador',
        'eBail service guide': 'Gabay sa serbisyo ng eBail',
        'A practical guide to preparing your document, identity documents, and questions before meeting a commissioned notary public.':
            'Praktikal na gabay sa paghahanda ng dokumento, mga ID, at mga tanong bago makipagkita sa notaryong may komisyon.',
        'Understand the usual cash-bail steps, what to confirm with the court, and which records to keep throughout the case.':
            'Unawain ang karaniwang hakbang sa cash bail, ang dapat kumpirmahin sa korte, at mga rekord na dapat itago habang dinidinig ang kaso.',
        'Learn how a surety application generally works, what to review before signing, and why both the surety company and court have a role.':
            'Alamin kung paano karaniwang gumagana ang aplikasyon sa surety, ano ang dapat suriin bago pumirma, at kung bakit may papel ang surety company at korte.',
        'Explore the guide': 'Basahin ang gabay',
        'Your guide': 'Gabay mo',
        'Overview': 'Pangkalahatang-ideya',
        Requirements: 'Mga kailangan',
        Fees: 'Mga bayarin',
        Terms: 'Mga tuntunin',
        Timeline: 'Tagal ng proseso',
        Approval: 'Pag-apruba',
        FAQs: 'Mga madalas itanong',
        Section: 'Bahagi',
        'Guide progress': 'Pag-usad sa gabay',
        'A helpful reminder': 'Mahalagang paalala',
        'This guide is general information, not legal advice. Confirm document-specific rules with the notary and the institution receiving your document.':
            'Pangkalahatang impormasyon ang gabay na ito, hindi legal na payo. Kumpirmahin sa notaryo at sa tatanggap ng dokumento ang mga partikular na tuntunin.',
        'This guide is general information, not legal advice. The court decides bail and its conditions; confirm current instructions with the court or your lawyer.':
            'Pangkalahatang impormasyon ang gabay na ito, hindi legal na payo. Korte ang nagpapasya sa piyansa at mga kondisyon nito; kumpirmahin ang pinakabagong tagubilin sa korte o abogado mo.',
        'This guide is general information, not legal advice. Review the surety agreement and confirm current requirements with the company and the court.':
            'Pangkalahatang impormasyon ang gabay na ito, hindi legal na payo. Suriin ang kasunduan sa surety at kumpirmahin sa kumpanya at korte ang kasalukuyang mga kailangan.',
        '← Previous': '← Nakaraan',
        'Next section →': 'Susunod na bahagi →',
        'Start a request →': 'Magsimula ng kahilingan →',
        'Choose the service you need and see what to prepare.':
            'Piliin ang serbisyong kailangan mo at tingnan ang dapat ihanda.',
        'Three steps. A clearer path to what comes next.':
            'Tatlong hakbang. Mas malinaw na susunod na gagawin.',
        'Start with the service you need, prepare the important details, and send your request.':
            'Magsimula sa serbisyong kailangan mo, ihanda ang mahahalagang detalye, at ipadala ang kahilingan.',
        'Choose a service': 'Piliin ang serbisyo',
        'Identify whether you need notarization, a cash bond, or a surety bond.':
            'Tukuyin kung kailangan mo ng pagpapanotaryo, cash bond, o surety bond.',
        'Prepare the details': 'Ihanda ang mga detalye',
        'Check the list and prepare the documents related to your request.':
            'Tingnan ang checklist at ihanda ang mga dokumentong kailangan sa iyong kahilingan.',
        'Send your request': 'Ipadala ang kahilingan',
        'Share your contact details and message so we can begin communicating.':
            'Ibahagi ang iyong contact details at mensahe para masimulan ang pakikipag-ugnayan.',
        'Requirements and approval still depend on the court, surety company, or notary public.':
            'Nakasalalay pa rin sa korte, surety company, o notary public ang mga kailangan at pag-apruba.',
        'Bail and notarization, explained simply': 'Piyansa at notaryo, ipinaliwanag nang simple',
        'The process can be confusing, especially the first time. eBail is here to help you prepare before you take action.':
            'Maaaring nakakalito ang proseso, lalo na kung unang beses. Narito ang eBail para tulungan kang maghanda bago kumilos.',
        'Clear requirements': 'Malinaw na mga kailangan',
        'Know what to bring before you go.': 'Alamin ang dadalhin bago pumunta.',
        'Straightforward explanations': 'Tapat na paliwanag',
        'The court, surety company, and notary public still make their own decisions.':
            'Ang korte, surety company, at notary public pa rin ang nagpapasya.',
        'Guidance for each service': 'Gabay sa bawat serbisyo',
        'Notarization, cash bond, and surety bond information in one place.':
            'Nasa iisang lugar ang impormasyon tungkol sa notaryo, cash bond, at surety bond.',
        'What is the difference between a cash bond and a surety bond?':
            'Ano ang pagkakaiba ng cash bond at surety bond?',
        'With a cash bond, the full bail amount is deposited. With a surety bond, an accredited surety company guarantees the bail in exchange for a premium.':
            'Sa cash bond, buong halaga ng piyansa ang idinedeposito. Sa surety bond, ginagarantiyahan ng accredited surety company ang piyansa kapalit ng premium.',
        'Can bail be posted in every case?': 'Lahat ba ng kaso ay puwedeng piyansahan?',
        'No. It depends on the case and the court’s decision. Consult a lawyer first.':
            'Hindi. Depende ito sa kaso at desisyon ng korte. Kumonsulta muna sa abogado.',
        'Can a document be notarized if I am not present?':
            'Puwede bang magpa-notaryo kahit wala ako?',
        'The signer must appear before the notary, in person or through a method allowed by Supreme Court rules.':
            'Kailangang humarap sa notary ang pumipirma, personal man o sa paraang pinahihintulutan ng Supreme Court rules.',
        'Let’s start your request.': 'Simulan natin ang request mo.',
        'Tell us which service you need. Prepare the details so the next step is clear.':
            'Ibahagi kung anong serbisyo ang kailangan mo. Ihanda ang mga detalye para mas malinaw ang susunod na hakbang.',
        'Before you send': 'Bago magpadala',
        'The form opens your email app to send the message. Do not include sensitive case details.':
            'Bubuksan ng form ang email app mo para ipadala ang mensahe. Huwag isama ang sensitibong detalye ng kaso.',
        'Name': 'Pangalan',
        'Mobile or email': 'Mobile o email',
        'Service': 'Serbisyo',
        'How can we help?': 'Paano kami makakatulong?',
        'Send request by email': 'Ipadala ang request sa email',
        'Review service details and requirements, or send a request if you are ready to ask a question.':
            'Tingnan ang detalye at mga kailangan sa serbisyo, o ipadala ang request kung handa ka nang magtanong.',
        'Add the image here': 'Ilagay ang larawan dito',
        'About eBail': 'Tungkol sa eBail',
        'Don’t have an account?': 'Wala ka pang account?',
        'Already have an account?': 'May account ka na?',
        'Notarization is an official act performed by a commissioned notary public. Depending on the document and the notarial act, the notary verifies the signer\'s identity, willingness, and appearance, then records the act in the notarial register.':
            'Opisyal na gawain ang pagpapanotaryo na isinasagawa ng notaryong may komisyon. Depende sa dokumento at notarial act, tinitiyak ng notaryo ang pagkakakilanlan at kusang-loob na paglagda ng lumagda at itinatala ang gawain sa notarial register.',
        'Common documents include affidavits, acknowledgments, special powers of attorney, and certain deeds or agreements. The correct notarial act depends on the document\'s purpose and wording, so bring the complete document rather than relying on a title alone.':
            'Kabilang sa karaniwang dokumento ang mga affidavit, acknowledgment, special power of attorney, at ilang kasulatan o kasunduan. Nakadepende sa layunin at nilalaman ng dokumento ang tamang notarial act, kaya dalhin ang buong dokumento at huwag umasa sa pamagat lamang.',
        'Notarization does not automatically make every statement in a document true or guarantee that the document will be accepted by a court, agency, or other recipient. Ask the receiving institution about its requirements, and consult a lawyer if you need legal advice or help deciding what a document should say.':
            'Hindi awtomatikong pinatutunayang totoo ng pagpapanotaryo ang lahat ng pahayag sa dokumento, at hindi nito ginagarantiya na tatanggapin ito ng korte, ahensiya, o iba pang tatanggap. Itanong sa tatanggap na institusyon ang mga kailangan nito at kumonsulta sa abogado kung kailangan mo ng legal na payo o tulong sa pagbuo ng dokumento.',
        'Bring the complete final document and leave signature lines unsigned until the notary tells you to sign. Do not leave unexplained blanks; if information is missing, ask the document preparer or receiving institution how it should be completed.':
            'Dalhin ang kumpleto at pinal na dokumento, at huwag munang pumirma hangga’t hindi sinasabi ng notaryo. Huwag mag-iwan ng blangkong bahagi nang walang paliwanag; kung may kulang na impormasyon, itanong sa naghanda ng dokumento o sa tatanggap na institusyon kung paano ito kukumpletuhin.',
        'Each person who must sign generally needs to appear before the notary and present acceptable, current evidence of identity. Bring the original ID, and contact the notary ahead of time if you are unsure whether your ID or supporting documents will be accepted.':
            'Karaniwang kailangang humarap sa notaryo ang bawat pipirma at magpakita ng katanggap-tanggap at balidong patunay ng pagkakakilanlan. Dalhin ang orihinal na ID at makipag-ugnayan muna sa notaryo kung hindi ka tiyak kung tatanggapin ang iyong ID o mga kalakip na dokumento.',
        'For a representative signing for another person or organization, bring the document showing that authority, such as an appropriate authorization or corporate record. The notary may request additional documents or decline to proceed if identity, authority, or the document cannot be properly verified.':
            'Kung kinatawan ka at pipirma para sa ibang tao o organisasyon, dalhin ang dokumentong nagpapatunay ng iyong awtoridad, gaya ng kaukulang pahintulot o rekord ng kumpanya. Maaaring humingi ang notaryo ng dagdag na dokumento o tumangging magpatuloy kung hindi mapatunayan nang maayos ang pagkakakilanlan, awtoridad, o dokumento.',
        'The total cost can depend on the type of notarial act, the document, the number of signers, copies, and any additional services requested. Ask for the complete fee before proceeding.':
            'Maaaring mag-iba ang kabuuang gastos ayon sa uri ng notarial act, dokumento, dami ng pipirma at kopya, at iba pang serbisyong kailangan. Itanong ang buong bayad bago magpatuloy.',
        'There is no price list or fixed processing charge published in this guide. Confirm the current fee directly with the notary public or office handling your request; do not assume that a document\'s page count alone determines the price.':
            'Walang nakasaad na listahan ng presyo o takdang processing fee sa gabay na ito. Direktang kumpirmahin ang kasalukuyang bayad sa notaryo o opisinang hahawak ng kahilingan; huwag ipagpalagay na bilang lang ng pahina ang batayan ng presyo.',
        'The signer is responsible for reading and understanding the document and for the truth and completeness of the statements made in it. A notary public is not automatically your lawyer and does not replace independent legal advice.':
            'Responsibilidad ng lumagda na basahin at unawain ang dokumento at tiyaking totoo at kumpleto ang mga pahayag dito. Hindi awtomatikong abogado mo ang notaryo at hindi nito pinapalitan ang malayang legal na payo.',
        'The notary may ask questions, request more proof of identity or authority, or refuse to notarize if the signer does not appear, seems unwilling or unable to understand the act, or the document is incomplete or irregular.':
            'Maaaring magtanong ang notaryo, humingi ng dagdag na patunay ng pagkakakilanlan o awtoridad, o tumangging magpanotaryo kung hindi humarap ang lumagda, tila hindi kusang-loob o hindi nauunawaan ang gagawin, o kulang o may iregularidad ang dokumento.',
        'Never sign for another person or ask anyone to sign in their place without proper legal authority. Requirements for a representative, a signer who cannot sign in the usual way, or a signer using an interpreter can depend on the circumstances and applicable rules.':
            'Huwag pumirma para sa ibang tao o magpakiusap sa iba na pumirma para sa iyo nang walang wastong legal na awtoridad. Maaaring mag-iba ang mga kailangan para sa kinatawan, lumagdang hindi makapirma sa karaniwang paraan, o gumagamit ng interpreter depende sa sitwasyon at mga naaangkop na tuntunin.',
        'Timing depends on the document\'s readiness, the number of signers, identity checks, and the notary\'s availability. A complete, straightforward request may take less time than a document that needs correction or additional review.':
            'Nakadepende ang tagal sa kahandaan ng dokumento, dami ng pipirma, pagsusuri ng pagkakakilanlan, at iskedyul ng notaryo. Maaaring mas mabilis ang kumpleto at simpleng kahilingan kaysa dokumentong kailangang itama o suriin pa.',
        'No guaranteed turnaround time is offered here. Contact the notary in advance if you have a deadline, and allow time to correct missing information or obtain documents requested during the review.':
            'Walang ipinapangakong takdang oras ng pagproseso rito. Makipag-ugnayan nang maaga sa notaryo kung may deadline ka at maglaan ng oras para itama ang kulang na detalye o kunin ang mga dokumentong hihingin sa pagsusuri.',
        'The commissioned notary public decides whether the requested act can proceed after reviewing the document, confirming the signer\'s identity and appearance, and checking that the signer is acting willingly.':
            'Ang notaryong may komisyon ang nagpapasya kung maaari ang hinihinging gawain matapos suriin ang dokumento, tiyakin ang pagkakakilanlan at pagharap ng lumagda, at kumpirmahing kusang-loob ang paglagda.',
        'A receiving office, court, or other institution may have separate rules for accepting a notarized document. Confirm those rules with the recipient before relying on a document for a filing or transaction.':
            'Maaaring may hiwalay na tuntunin ang tatanggap na opisina, korte, o institusyon sa pagtanggap ng notarized na dokumento. Kumpirmahin muna ang mga tuntuning iyon bago gamitin ang dokumento sa paghahain o transaksiyon.',
        'Can someone sign for me? Only where the person has the required legal authority and the notary can verify it. Ask the notary and the institution receiving the document what proof of authority is required.':
            'Puwede bang ibang tao ang pumirma para sa akin? Kung may kinakailangang legal na awtoridad lamang at mapatutunayan ito ng notaryo. Itanong sa notaryo at tatanggap na institusyon kung anong patunay ng awtoridad ang kailangan.',
        'Can I bring a photocopy of my ID? Bring the original ID for identity verification. Whether a particular ID is acceptable is decided under the applicable rules and by the notary.':
            'Puwede bang photocopy ng ID ang dalhin? Dalhin ang orihinal na ID para sa beripikasyon. Nakabatay sa mga naaangkop na tuntunin at pasya ng notaryo kung katanggap-tanggap ang partikular na ID.',
        'Can I sign the document before I arrive? Keep it unsigned unless the notary has specifically instructed otherwise; the notary may need to witness the signing or confirm the signer\'s acknowledgment.':
            'Puwede bang pumirma bago pumunta? Huwag munang pumirma maliban kung may ibang tiyak na tagubilin ang notaryo; maaaring kailangang masaksihan ng notaryo ang paglagda o kumpirmahin ang pagkilala rito ng lumagda.',
        'Does notarization confirm that my document is legally correct? No. Notarization records an official act; it is not a substitute for legal review or a guarantee that another institution will accept the document.':
            'Tinitiyak ba ng pagpapanotaryo na legal na tama ang dokumento ko? Hindi. Itinatala nito ang isang opisyal na gawain; hindi ito kapalit ng legal na pagsusuri o garantiya na tatanggapin ito ng ibang institusyon.',
        'A cash bond is money deposited with the court or other authorized office as bail, subject to the conditions set by the court. It is intended to secure the accused person\'s appearance while the case is pending.':
            'Ang cash bond ay perang idinedeposito sa korte o awtorisadong opisina bilang piyansa, alinsunod sa mga kondisyong itinakda ng korte. Layunin nitong tiyaking haharap ang akusado habang dinidinig ang kaso.',
        'The court determines whether bail is available, the amount, and the conditions. The process and payment instructions can differ by case and court, so confirm the current order and the authorized receiving office before preparing payment.':
            'Korte ang nagpapasya kung maaari ang piyansa, magkano ito, at ano ang mga kondisyon. Maaaring mag-iba ang proseso at tagubilin sa pagbabayad ayon sa kaso at korte, kaya kumpirmahin ang kasalukuyang utos at awtorisadong tumanggap bago maghanda ng bayad.',
        'A cash bond is not the same as a fine, and posting it does not end the criminal case or determine its outcome. The accused must continue to follow court instructions and attend required proceedings.':
            'Hindi multa ang cash bond, at hindi nagtatapos o nagpapasya sa kahihinatnan ng kasong kriminal ang pagdeposito nito. Dapat pa ring sundin ng akusado ang tagubilin ng korte at dumalo sa mga kinakailangang pagdinig.',
        'Start with the latest bail order or written instructions from the court. Check the case number, court branch, accused person\'s name, amount, payment destination, and any additional conditions; ask the court to clarify discrepancies before paying.':
            'Magsimula sa pinakabagong utos ng piyansa o nakasulat na tagubilin ng korte. Suriin ang numero ng kaso, sangay ng korte, pangalan ng akusado, halaga, lugar ng pagbabayad, at iba pang kondisyon; ipalinaw muna sa korte ang anumang hindi tugma bago magbayad.',
        'Bring the identification and case documents requested by the court, along with identification for the person making the deposit if someone else is paying. Requirements can vary, so verify the list with the court clerk or authorized office first.':
            'Dalhin ang mga ID at dokumento ng kaso na hinihingi ng korte, pati ID ng magdedeposito kung ibang tao ang magbabayad. Maaaring mag-iba ang mga kailangan kaya tiyakin muna ang listahan sa kawani ng korte o awtorisadong opisina.',
        'Use only the payment method and receiving office confirmed by the court. Ask how the deposit should be identified and what documents you will receive as proof of payment.':
            'Gamitin lamang ang paraan ng pagbabayad at opisina na kinumpirma ng korte. Itanong kung paano dapat tukuyin ang deposito at anong dokumento ang matatanggap bilang patunay ng bayad.',
        'The bail amount is set by the court for the particular case. It is separate from any assistance or processing fee that a private service provider may charge.':
            'Korte ang nagtatakda ng halaga ng piyansa para sa partikular na kaso. Hiwalay ito sa anumang bayad sa tulong o pagproseso na maaaring singilin ng pribadong tagapagbigay-serbisyo.',
        'This guide does not publish a bail amount or service-fee schedule. Confirm the exact amount, any authorized charges, and accepted payment methods with the court and the service provider before handing over money.':
            'Walang nakasaad na halaga ng piyansa o talaan ng service fee sa gabay na ito. Kumpirmahin sa korte at tagapagbigay-serbisyo ang eksaktong halaga, awtorisadong singil, at tinatanggap na paraan ng pagbabayad bago mag-abot ng pera.',
        'Request an official receipt for every payment and keep it with the case records. Do not treat an informal acknowledgment or a quoted estimate as proof that the court has received the deposit.':
            'Humingi ng opisyal na resibo sa bawat bayad at itago ito kasama ng mga rekord ng kaso. Huwag ituring na patunay ng pagtanggap ng deposito ng korte ang impormal na pagkilala o pagtatayang halaga.',
        'The accused must comply with the court\'s bail conditions, including appearing whenever required and following any other instructions in the order. The person who deposited the money should keep contact details current and retain the case and payment records.':
            'Dapat sundin ng akusado ang mga kondisyon ng piyansa, kabilang ang pagharap kapag ipinatawag at pagsunod sa iba pang tagubilin sa utos. Dapat panatilihing napapanahon ng nagdeposito ang contact details at itago ang mga rekord ng kaso at bayad.',
        'Failure to appear or breach of a condition can have serious consequences, including forfeiture proceedings and other court action. If an appearance cannot be made, contact the lawyer and court promptly rather than assuming the deposit protects against consequences.':
            'Maaaring magkaroon ng mabibigat na kahihinatnan ang hindi pagharap o paglabag sa kondisyon, kabilang ang proseso ng pag-forfeit at iba pang aksiyon ng korte. Kung hindi makakadalo, agad na makipag-ugnayan sa abogado at korte; huwag ipagpalagay na pinoprotektahan ka ng deposito laban sa mga kahihinatnan.',
        'Do not assume the money will be returned automatically when the case ends. The court controls cancellation and release of the deposit, and deductions or other conditions may apply under the relevant order and rules.':
            'Huwag ipagpalagay na awtomatikong ibabalik ang pera kapag natapos ang kaso. Korte ang nangangasiwa sa pagkansela at pagsasauli ng deposito, at maaaring may kaltas o ibang kondisyong naaayon sa utos at tuntunin.',
        'Processing time depends on the court\'s schedule, completeness of the documents, payment confirmation, and any required judicial action. Release does not happen simply because a payment was made; the required court order and release procedures must also be completed.':
            'Nakadepende ang tagal ng pagproseso sa iskedyul ng korte, pagkakumpleto ng dokumento, kumpirmasyon ng bayad, at kinakailangang aksiyon ng hukom. Hindi sapat ang pagbabayad lamang para makalaya; kailangan ding makumpleto ang kinakailangang utos ng korte at proseso ng pagpapalaya.',
        'There is no guaranteed timeline in this guide. Ask the court or your lawyer what steps remain and whether any paperwork, signatures, or additional checks are still required.':
            'Walang garantisadong takdang panahon sa gabay na ito. Itanong sa korte o abogado mo kung anong hakbang ang natitira at kung may papeles, pirma, o dagdag na pagsusuring kailangan pa.',
        'Only the court can determine bail eligibility, set or change its amount and conditions, and issue the orders needed for release. A private service can help organize information but cannot promise approval or direct the court\'s decision.':
            'Korte lamang ang maaaring magpasya kung maaari ang piyansa, magtakda o magbago ng halaga at kondisyon nito, at maglabas ng mga utos para sa pagpapalaya. Makakatulong ang pribadong serbisyo sa pag-aayos ng impormasyon ngunit hindi nito maipapangako ang pag-apruba o maididikta ang pasya ng korte.',
        'Before leaving the authorized payment office, confirm that the deposit has been officially recorded and ask what document proves payment. Follow the court\'s instructions about obtaining and presenting any release order.':
            'Bago umalis sa awtorisadong tanggapan ng bayaran, tiyaking opisyal nang naitala ang deposito at itanong kung anong dokumento ang patunay ng bayad. Sundin ang tagubilin ng korte sa pagkuha at pagpapakita ng anumang utos ng pagpapalaya.',
        'Can someone else post the cash bond? A person other than the accused may be able to make the deposit, subject to the court\'s requirements. Confirm who may pay, what identification is needed, and whose name will appear on the receipt.':
            'Puwede bang ibang tao ang magdeposito ng cash bond? Maaaring payagan ito ayon sa mga kailangan ng korte. Kumpirmahin kung sino ang maaaring magbayad, anong ID ang kailangan, at kaninong pangalan ang ilalagay sa resibo.',
        'Will the cash bond be refunded? A refund is not automatic. The court must act on the bond, and the deposit may be subject to deductions or other conditions. Ask the court about the cancellation and refund process and keep the original receipt.':
            'Maibabalik ba ang cash bond? Hindi ito awtomatiko. Kailangang kumilos ang korte tungkol sa bond at maaaring may kaltas o ibang kondisyon sa deposito. Itanong sa korte ang proseso ng pagkansela at refund at itago ang orihinal na resibo.',
        'Does posting bail dismiss the case? No. Bail concerns release while a case is pending; it does not resolve the charge or remove the obligation to attend court.':
            'Nawawala ba ang kaso kapag nagpyansa? Hindi. Tungkol ang piyansa sa pagpapalaya habang nakabinbin ang kaso; hindi nito nilulutas ang paratang o inaalis ang obligasyong dumalo sa korte.',
        'Where should I pay? Pay only at the location and through the method stated or confirmed by the court. Verify instructions independently before transferring or handing over funds.':
            'Saan ako dapat magbayad? Magbayad lamang sa lugar at paraang nakasaad o kinumpirma ng korte. Tiyakin nang hiwalay ang mga tagubilin bago maglipat o mag-abot ng pera.',
        'A surety bond is a guarantee issued by a surety company in connection with bail. Rather than depositing the full bail amount as cash, an applicant applies to a company that may agree to guarantee the obligation, subject to its review and the court\'s approval.':
            'Ang surety bond ay garantiya ng surety company kaugnay ng piyansa. Sa halip na ideposito bilang cash ang buong halaga, maaaring mag-apply ang isang tao sa kumpanyang posibleng gumarantiya sa obligasyon, depende sa pagsusuri nito at pag-apruba ng korte.',
        'The applicant typically pays a premium for the company\'s service. The premium is not the bail amount, and paying it does not itself mean the bond has been issued, accepted by the court, or that the accused has been released.':
            'Karaniwang nagbabayad ng premium ang aplikante para sa serbisyo ng kumpanya. Hindi ito ang halaga ng piyansa; hindi rin nangangahulugan ang pagbabayad nito na naibigay na ang bond, tinanggap na ito ng korte, o nakalaya na ang akusado.',
        'Availability, eligibility, and terms depend on the case, the surety company\'s underwriting, and the court\'s requirements. Compare the written terms with a cash-bail option and ask a lawyer if you are unsure which option applies.':
            'Nakadepende sa kaso, pagsusuri ng surety company, at mga kailangan ng korte ang availability, pagiging kwalipikado, at mga tuntunin. Ihambing ang nakasulat na kondisyon sa cash bail at kumonsulta sa abogado kung hindi ka tiyak kung aling opsiyon ang naaangkop.',
        'Have the case number, court branch, bail order or amount, and the accused person\'s correct identifying details ready. The surety company may ask for the latest court documents before it can assess an application.':
            'Ihanda ang numero ng kaso, sangay ng korte, utos o halaga ng piyansa, at tamang detalye ng pagkakakilanlan ng akusado. Maaaring hingin ng surety company ang pinakabagong dokumento ng korte bago suriin ang aplikasyon.',
        'Applicants and proposed guarantors may be asked for valid identification, contact information, proof of address or income, photographs, or other supporting records. The exact checklist depends on the company\'s review; confirm it directly and provide information only through a verified channel.':
            'Maaaring hingan ang mga aplikante at iminungkahing guarantor ng balidong ID, contact information, patunay ng tirahan o kita, litrato, o iba pang rekord. Nakadepende sa pagsusuri ng kumpanya ang eksaktong listahan; direktang kumpirmahin ito at magbigay lamang ng impormasyon sa beripikadong channel.',
        'Ask whether collateral, a co-signer, or additional documents are required and whether originals must be presented. Do not sign blank forms or provide false or incomplete information.':
            'Itanong kung kailangan ng kolateral, kasamang pipirma, o dagdag na dokumento at kung kailangang ipakita ang mga orihinal. Huwag pumirma sa blangkong form o magbigay ng mali o kulang na impormasyon.',
        'A surety premium and any additional charges are set by the company and depend on the application and its written terms. Ask for an itemized total, payment method, due date, and an official receipt before paying.':
            'Kumpanya ang nagtatakda ng surety premium at anumang dagdag na singil batay sa aplikasyon at nakasulat na kondisyon nito. Humingi ng detalyadong kabuuan, paraan at takdang petsa ng bayad, at opisyal na resibo bago magbayad.',
        'Do not assume the premium is refundable. Refunds, cancellations, collateral, and other financial obligations are governed by the agreement and applicable rules; read the contract carefully and request an explanation of any clause you do not understand.':
            'Huwag ipagpalagay na maibabalik ang premium. Saklaw ng kasunduan at naaangkop na tuntunin ang refund, pagkansela, kolateral, at iba pang obligasyong pinansiyal; basahing mabuti ang kontrata at magpatulong magpaliwanag sa mga kondisyong hindi mo nauunawaan.',
        'This guide does not publish a premium rate or guarantee a quote. Confirm the current amount directly with the surety company and compare it with the total cost and conditions of other available options.':
            'Walang inilalathalang premium rate o garantisadong presyo sa gabay na ito. Direktang kumpirmahin sa surety company ang kasalukuyang halaga at ihambing ito sa kabuuang gastos at kondisyon ng iba pang opsiyon.',
        'The accused remains responsible for complying with the court\'s conditions and appearing at every required hearing. A surety bond does not remove those obligations or decide the outcome of the case.':
            'Responsibilidad pa rin ng akusado na sundin ang mga kondisyon ng korte at dumalo sa lahat ng kinakailangang pagdinig. Hindi inaalis ng surety bond ang mga obligasyong ito o nagpapasya sa kahihinatnan ng kaso.',
        'A guarantor or indemnitor may take on contractual responsibilities if the accused fails to comply. Review who is responsible, what events trigger a claim, whether collateral is involved, and how the company\'s agreement handles costs or reimbursement.':
            'Maaaring magkaroon ng mga responsibilidad sa kontrata ang guarantor o indemnitor kapag hindi sumunod ang akusado. Suriin kung sino ang mananagot, anong pangyayari ang magpapasimula ng claim, kung may kolateral, at paano tinutukoy ng kasunduan ang gastos o pagsasauli ng bayad.',
        'Check the bond\'s coverage, validity, and any renewal or notice requirements in writing. If the case details or court orders change, contact the surety company and lawyer to confirm whether further steps are needed.':
            'Suriin nang nakasulat ang saklaw at bisa ng bond at anumang kailangan sa renewal o pagbibigay-abiso. Kung magbago ang detalye ng kaso o utos ng korte, makipag-ugnayan sa surety company at abogado para kumpirmahin kung may susunod pang hakbang.',
        'The process may include document collection, identity and financial review, contract signing, bond issuance, court filing, and court action. Delays can occur if information is incomplete or additional review is needed.':
            'Maaaring kabilang sa proseso ang pangangalap ng dokumento, pagsusuri ng pagkakakilanlan at pananalapi, pagpirma ng kontrata, pag-isyu ng bond, paghahain sa korte, at aksiyon ng korte. Maaaring maantala kung kulang ang impormasyon o kailangan pa ng pagsusuri.',
        'There is no guaranteed approval or turnaround time in this guide. Ask the company which steps are outstanding, then confirm with the court whether the bond has been filed and what order or procedure is still required.':
            'Walang garantisadong pag-apruba o oras ng pagproseso sa gabay na ito. Itanong sa kumpanya kung anong hakbang ang kulang, at kumpirmahin sa korte kung naihain na ang bond at kung anong utos o proseso pa ang kailangan.',
        'The surety company decides whether to accept the application under its underwriting and contract terms. The court separately determines whether the bond satisfies the requirements in the case.':
            'Ang surety company ang nagpapasya kung tatanggapin ang aplikasyon batay sa pagsusuri at mga kondisyon ng kontrata nito. Hiwalay na nagpapasya ang korte kung natutugunan ng bond ang mga kailangan sa kaso.',
        'Payment of a premium or completion of an application is not a guarantee of acceptance or release. Request written confirmation of the company\'s decision and follow the court\'s instructions about filing, approval, and release.':
            'Hindi garantiya ng pagtanggap o pagpapalaya ang pagbabayad ng premium o pagkumpleto ng aplikasyon. Humingi ng nakasulat na kumpirmasyon sa pasya ng kumpanya at sundin ang tagubilin ng korte tungkol sa paghahain, pag-apruba, at pagpapalaya.',
        'Is a surety bond the same as paying the full bail amount? No. A surety company provides a guarantee under its agreement, and the applicant generally pays a premium. Contract obligations and court approval still apply.':
            'Katulad ba ng pagbabayad ng buong piyansa ang surety bond? Hindi. Nagbibigay ng garantiya ang surety company ayon sa kasunduan nito at karaniwang nagbabayad ng premium ang aplikante. Nananatili ang mga obligasyon sa kontrata at pag-apruba ng korte.',
        'Is a guarantor always required? Requirements vary by surety company and application. Ask the company who must sign, what responsibilities each person accepts, and whether collateral is required.':
            'Palaging kailangan ba ng guarantor? Nag-iiba ang mga kailangan ayon sa surety company at aplikasyon. Itanong kung sino ang kailangang pumirma, anong responsibilidad ang tinatanggap ng bawat isa, at kung kailangan ng kolateral.',
        'Can I get the premium back if the case is dismissed? Do not assume so. The agreement controls the premium and cancellation terms; ask for the policy in writing before signing or paying.':
            'Mababalik ba ang premium kung ibinasura ang kaso? Huwag ipagpalagay na oo. Nasa kasunduan ang kondisyon sa premium at pagkansela; hingin nang nakasulat ang patakaran bago pumirma o magbayad.',
        'Does an approved surety application guarantee release? No. The court must accept the bond and complete any required release process. Confirm the status with the court rather than relying only on an application or payment receipt.':
            'Garantiya ba ng pagpapalaya ang aprubadong aplikasyon sa surety? Hindi. Kailangang tanggapin ng korte ang bond at kumpletuhin ang kinakailangang proseso ng pagpapalaya. Kumpirmahin ang estado nito sa korte at huwag umasa lamang sa aplikasyon o resibo ng bayad.'
    },
    en: {
        'Tahanan': 'Home',
        'Mga serbisyo': 'Services',
        'Paano ito gumagana': 'How it works',
        'Mga tanong': 'FAQ',
        'Makipag-ugnayan': 'Contact',
        'Humingi ng tulong': 'Get assistance',
        'Mag-sign up': 'Sign Up',
        'Maghanap ng serbisyo': 'Search services',
        'Walang nahanap na serbisyo.': 'No services found.',
        'Mabilisang link': 'Quick links',
        'Mga legal na detalye': 'Legal compliance',
        'Pagkakakilanlan ng negosyo': 'Business legitimacy',
        'Rehistradong pangalan': 'Registered name',
        'Numero ng rehistro sa DTI / SEC': 'DTI / SEC registration no.',
        'Numero ng permit ng alkalde': 'Mayor’s permit no.',
        'Katuwang na surety': 'Surety partner',
        'Address ng opisina': 'Office address',
        'Patakaran sa privacy': 'Privacy Policy',
        'Mga tuntunin ng serbisyo': 'Terms of Service',
        'Patakaran sa refund': 'Refund Policy',
        'Paalala': 'Disclaimer',
        'Tulong para sa mga kahilingan sa notaryo, cash bond, at surety bond.':
            'Assistance for notarization, cash bond, and surety bond requests.',
        'Maaaring hingin ang mga detalye ng rehistro ng negosyo.':
            'Business registration details available upon request.',
        'Pagpapanotaryo': 'Notarization',
        'Magsimula ng kahilingan': 'Start a request',
        'Tingnan ang mga serbisyo': 'View services',
        'Pangkalahatang-ideya': 'Overview',
        'Mga kailangan': 'Requirements',
        'Mga bayarin': 'Fees',
        'Tagal ng proseso': 'Timeline',
        'Mga madalas itanong': 'FAQs',
        'Bahagi': 'Section',
        'Pag-usad sa gabay': 'Guide progress',
        'Mahalagang paalala': 'A helpful reminder',
        '← Nakaraan': '← Previous',
        'Susunod na bahagi →': 'Next section →',
        '← Previous': '← Previous',
        'Buong pangalan': 'Full name',
        'Buong pangalan mo': 'Your full name',
        'Numero ng cellphone': 'Mobile number',
        'Numero ng cellphone mo': 'Your mobile number',
        'ikaw@example.com': 'you@example.com',
        'Gumawa ng password': 'Create a password',
        'Kumpirmahin ang password': 'Confirm password',
        'Ulitin ang password': 'Repeat password',
        'Sumasang-ayon ako sa ': 'I agree to the ',
        ' at sa ': ' and ',
        'Mga Tuntunin ng Serbisyo': 'Terms of Service',
        'Patakaran sa Privacy': 'Privacy Policy',
        'Wala ka pang account?': 'Don’t have an account?',
        'May account ka na?': 'Already have an account?',
        'Gumawa ng account': 'Create an account',
        'Magrehistro': 'Register',
        'Maligayang pagbabalik': 'Welcome back',
        'Mas malinaw na ang susunod mong hakbang.': 'Your next step, made clearer.',
        'Mag-sign in para magpatuloy sa iyong eBail account. Alamin muna ang mga ihahanda? Tingnan ang mga gabay sa serbisyo anumang oras.':
            'Sign in to continue to your eBail account. Need to check what to prepare? Explore the service guides anytime.',
        'Mga gabay sa serbisyo': 'Service guides',
        'Impormasyon tungkol sa notaryo, cash bond, at surety bond—nakaayos para masundan mo ang mga susunod na hakbang.':
            'Notarization, cash bond, and surety bond information—organized to help you understand the next steps.',
        'Tingnan ang mga serbisyo': 'Browse services',
        'Iyong eBail account': 'Your eBail account',
        'Mag-log in': 'Log in',
        'Ilagay ang detalye ng iyong account para magpatuloy.': 'Enter your account details to continue.',
        'Ilagay ang iyong password': 'Enter your password',
        'Tandaan ako': 'Remember me',
        'Nakalimutan ang password?': 'Forgot password?',
        'Kailangan mo ba ng tulong?': 'Need help?',
        'Makipag-ugnayan sa aming team': 'Contact our team',
        'Magsimula sa mas malinaw na plano.': 'Start with a clearer plan.',
        'Gumawa ng eBail account para magpatuloy. Suriin ang mga gabay sa serbisyo para malaman ang ihahanda sa iyong kahilingan.':
            'Set up your eBail account to continue. You can review the service guides to learn what to prepare for your request.',
        'Bago ka magsimula': 'Before you begin',
        'Gumamit ng contact details na maa-access mo.': 'Use contact details you can access.',
        'Pumili ng matibay at pribadong password.': 'Choose a strong, private password.',
        'Basahin ang mga tuntunin at patakaran sa privacy.': 'Read the terms and privacy policy.',
        'Ilagay ang iyong mga detalye para makapagsimula.': 'Fill in your details to get started.',
        'Magsimula sa serbisyong kailangan mo, maghanda ng mahahalagang detalye, at ipadala ang request.':
            'Start with the service you need, prepare the important details, and send your request.',
        'Choose the service you need and see what to prepare.':
            'Piliin ang kailangan mong serbisyo at tingnan ang dapat ihanda.',
        'Three steps. A clearer path to what comes next.':
            'Tatlong hakbang. Mas malinaw na susunod na gagawin.',
        'Start with a service': 'Piliin ang serbisyo',
        'Prepare the details': 'Ihanda ang mga detalye',
        'Send your request': 'Ipadala ang iyong kahilingan',
        'Identify whether you need notarization, a cash bond, or a surety bond.':
            'Tukuyin kung kailangan mo ng pagpapanotaryo, cash bond, o surety bond.',
        'Check the list and prepare the documents related to your request.':
            'Tingnan ang listahan at ihanda ang mga dokumentong kailangan sa iyong kahilingan.',
        'Share your contact details and message so we can begin communicating.':
            'Ibahagi ang iyong contact details at mensahe para masimulan natin ang pakikipag-ugnayan.',
        'The court, surety company, and notary public still make their own decisions.':
            'Ang korte, surety company, at notaryo pa rin ang nagpapasya.',
        'Bail and notarization, explained simply': 'Piyansa at notaryo, ipinaliwanag nang simple',
        'The process can be confusing, especially the first time. eBail is here to help you prepare before you take action.':
            'Maaaring nakakalito ang proseso, lalo na sa unang pagkakataon. Narito ang eBail para tulungan kang maghanda bago kumilos.',
        'Clear requirements': 'Malinaw na mga kailangan',
        'Know what to bring before you go.': 'Alamin ang dadalhin bago pumunta.',
        'Straightforward explanations': 'Tapat na paliwanag',
        'Guidance for each service': 'Gabay sa bawat serbisyo',
        'Notarization, cash bond, and surety bond information in one place.':
            'Nasa iisang lugar ang impormasyon tungkol sa notaryo, cash bond, at surety bond.',
        'Frequently asked': 'Mga madalas itanong',
        'What is the difference between a cash bond and a surety bond?':
            'Ano ang pagkakaiba ng cash bond at surety bond?',
        'With a cash bond, the full bail amount is deposited. With a surety bond, an accredited surety company guarantees the bail in exchange for a premium.':
            'Sa cash bond, buong halaga ng piyansa ang idinedeposito. Sa surety bond, ginagarantiyahan ng accredited surety company ang piyansa kapalit ng premium.',
        'Can bail be posted in every case?': 'Lahat ba ng kaso ay maaaring piyansahan?',
        'No. It depends on the case and the court’s decision. Consult a lawyer first.':
            'Hindi. Nakadepende ito sa kaso at pasya ng korte. Kumonsulta muna sa abogado.',
        'Can a document be notarized if I am not present?':
            'Maaari bang manotaryo ang dokumento kahit wala ako?',
        'The signer must appear before the notary, in person or through a method allowed by Supreme Court rules.':
            'Kailangang humarap sa notaryo ang pipirma, personal man o sa paraang pinahihintulutan ng mga tuntunin ng Korte Suprema.',
        'Contact': 'Makipag-ugnayan',
        'Let’s start your request.': 'Simulan natin ang iyong kahilingan.',
        'Tell us which service you need. Prepare the details so the next step is clear.':
            'Ibahagi kung anong serbisyo ang kailangan mo. Ihanda ang mga detalye para luminaw ang susunod na hakbang.',
        'Before you send': 'Bago ipadala',
        'The form opens your email app to send the message. Do not include sensitive case details.':
            'Bubuksan ng form ang iyong email app para ipadala ang mensahe. Huwag isama ang sensitibong detalye ng kaso.',
        'Pangalan': 'Name',
        'Numero ng cellphone o email': 'Mobile number or email',
        'Serbisyo': 'Service',
        'Paano kami makakatulong?': 'How can we help?',
        'Ipadala ang kahilingan sa email': 'Send request by email',
        'Ang susunod mong hakbang': 'Your next step',
        'Start with the right service. Prepare what you need.':
            'Simulan sa tamang serbisyo. Ihanda ang kailangan.',
        'Review service details and requirements, or send a request if you are ready to ask a question.':
            'Tingnan ang detalye at mga kailangan sa serbisyo, o ipadala ang iyong kahilingan kung handa ka nang magtanong.',
        'Ipadala ang kahilingan →': 'Start a request →',
        'Log in': 'Mag-log in',
        'Magrehistro': 'Register',
        'Admin log in': 'Pag-login ng administrador',
        'Administrator portal': 'Portal ng administrador',
        'Pamahalaan ang mga kahilingan sa serbisyo sa iisang lugar.':
            'Manage service requests in one place.',
        'Para lamang ito sa mga awtorisadong administrador ng eBail.':
            'This sign-in is for authorized eBail administrators.',
        'Sign in with your administrator credentials.':
            'Mag-sign in gamit ang iyong mga kredensyal bilang administrador.',
        'Email ng administrador': 'Admin email',
        'Mag-login bilang administrador': 'Log in as admin',
        'Gabay sa serbisyo ng eBail': 'eBail service guide',
        'Praktikal na gabay sa paghahanda ng dokumento, mga ID, at mga tanong bago makipagkita sa notaryong may komisyon.':
            'A practical guide to preparing your document, identity documents, and questions before meeting a commissioned notary public.',
        'Unawain ang karaniwang hakbang sa cash bail, ang dapat kumpirmahin sa korte, at mga rekord na dapat itago habang dinidinig ang kaso.':
            'Understand the usual cash-bail steps, what to confirm with the court, and which records to keep throughout the case.',
        'Alamin kung paano karaniwang gumagana ang aplikasyon sa surety, ano ang dapat suriin bago pumirma, at kung bakit may papel ang surety company at korte.':
            'Learn how a surety application generally works, what to review before signing, and why both the surety company and court have a role.',
        'Basahin ang gabay': 'Explore the guide',
        'Gabay mo': 'Your guide',
        'Apruba': 'Approval',
        'Mga bayarin': 'Fees',
        'Bahagi': 'Section',
        'Mahalagang paalala': 'A helpful reminder',
        'Nakaraan ←': '← Previous',
        'Susunod na bahagi →': 'Next section →',
        'Magsimula ng kahilingan →': 'Start a request →'
    }
}

const storageKey = 'ebail-language'
const language = ref(
    typeof window !== 'undefined' && window.localStorage.getItem(storageKey) === 'tl' ? 'tl' : 'en'
)

function setLanguage(value) {
    if (value !== 'en' && value !== 'tl') {
        throw new TypeError(`Unsupported language: ${value}`)
    }

    language.value = value
    if (typeof window !== 'undefined') {
        window.localStorage.setItem(storageKey, value)
    }
}

function t(text) {
    if (language.value === 'tl') {
        return translations.tl[text] ?? text
    }

    return text
}

export { language, setLanguage, t }
