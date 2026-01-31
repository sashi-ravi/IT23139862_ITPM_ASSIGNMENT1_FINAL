module.exports = {
	positiveCases: [
		{
			id: 'Pos_Fun_0001',
			input: 'thaaththaa gedhara avaa',
			expected: 'තාත්තා ගෙදර අවා',
		},

		{
			id: 'Pos_Fun_0002',
			input: 'mama enna parakku vevii. oyaa yanna.',
			expected: 'මම එන්න පරක්කු වෙවී. ඔයා යන්න',
		},

		{
			id: 'Pos_Fun_0003',
			input: 'oyaa lassana velaa.',
			expected: 'ඔයා ලස්සන වෙලා.',
		},

		{
			id: 'Pos_Fun_0004',
			input: 'mama ikmanata aavaa oyata parakku vevii kiyala hithalaa',
			expected: 'මම ඉක්මනට ආවා ඔයට පරක්කු වෙවී කියල හිතලා',
		},
		{
			id: 'Pos_Fun_0005',
			input: 'oyaa adha yanavadha?',
			expected: 'ඔයා අද යනවද?',
		},
		{
			id: 'Pos_Fun_0006',
			input: 'meeka karala thiyanna vahaama.',
			expected: 'මේක කරල තියන්න වහාම',
		},
		{
			id: 'Pos_Fun_0007',
			input: 'api anidhdhaa enavaa',
			expected: 'අපි අනිද්දා එනවා',
		},

		{
			id: 'Pos_Fun_0008',
			input: 'mata meka kiyavanna baehae',
			expected: 'මට මෙක කියවන්න බැහැ',
		},
		{
			id: 'Pos_Fun_0009',
			input: 'suBha raathriyak',
			expected: 'සුභ රාත්‍රියක්',
		},

		{
			id: 'Pos_Fun_0010',
			input: 'karuNaakaralaa mee vistharaya kiyanna',
			expected: 'කරුණාකරලා මේ විස්තරය කියන්න',
		},

		{
			id: 'Pos_Fun_0011',
			input: 'anee vadivenna',
			expected: 'අනේ වඩිවෙන්න',
		},

		{
			id: 'Pos_Fun_0012',
			input: 'harii. mama kiyanm ',
			expected: 'හරී. මම කියන්ම් ',
		},

		{
			id: 'Pos_Fun_0013',
			input: 'meeka kaapan',
			expected: 'මේක කාපන්',
		},

		{
			id: 'Pos_Fun_0014',
			input: 'uba adha enavanee',
			expected: 'උබ අද එනවනේ',
		},

		{
			id: 'Pos_Fun_0015',
			input: 'anee anee oyaa',
			expected: 'අනේ අනේ ඔයා',
		},

		{
			id: 'Pos_Fun_0016',
			input:
				'mee adha mata vaeda vagayak thiyenavaa oya puluvan nam gihin enna.mata enna vidhihak naee kiyala kiyanna anivaryenma.',
			expected:
				'මේ අද මට වැඩ වගයක් තියෙනවා ඔය පුලුවන් නම් ගිහින් එන්න.මට එන්න විදිහක් නෑ කියල කියන්න අනිවර්යෙන්ම.',
		},

		{
			id: 'Pos_Fun_0017',
			input: 'hemin hemin kanna anee',
			expected: 'හෙමින් හෙමින් කන්න අනේ',
		},

		{
			id: 'Pos_Fun_0018',
			input: 'adha lectures yanavadha?',
			expected: 'අද lectures යනවද?',
		},

		{
			id: 'Pos_Fun_0019',
			input: 'mama monavath karee nanee',
			expected: 'මම මොනවත් කරේ නනේ',
		},

		{
			id: 'Pos_Fun_0020',
			input: 'mama iiye giyaanee',
			expected: 'මම ඊයෙ ගියානේ',
		},

		{
			id: 'Pos_Fun_0021',
			input: 'oyaa hetadha ennee?',
			expected: 'ඔයා හෙටද එන්නේ?',
		},

		{
			id: 'Pos_Fun_0022',
			input: 'adha ne zoom meeting eka',
			expected: 'අද නේ zoom meeting එක',
		},

		{
			id: 'Pos_Fun_0023',
			input: 'wow oyaa supirine!.',
			expected: 'wow ඔයා සුපිරිනෙ!.',
		},

		{
			id: 'Pos_Fun_0024',
			input: 'eeka loku dheyakne',
			expected: 'ඒක ලොකු දෙයක්නෙ',
		},
	],

	negativeCases: [
		{
			id: 'Neg_Fun_0001',
			input: 'mamagedharayanawa',
			expected: 'මම ගෙදර යනවා',
		},

		{
			id: 'Neg_Fun_0002',
			input: 'api lecturesyanavadha? ithin',
			expected: 'අපි lectures යනවද? ඉතින්',
		},

		{
			id: 'Neg_Fun_0003',
			input:
				'mamagalleyannakiyala hadhuve oyath enavaadha mokada karanne ?api ekata yanavadha naethnam group eka dha yanne .ah ehema nam mamasmskaranam. ',
			expected:
				'මම galle යන්න කියල හදුවෙ ඔයත් එනවාද මොකඩ කරන්නේ ?අපි එකට යනවද නැත්නම් group එක ද යන්නෙ .අහ් එහෙම නම් මම sms කරනම්.',
		},

		{
			id: 'Neg_Fun_0004',
			input: 'hi ! anee',
			expected: 'hi ! අනේ',
		},

		{
			id: 'Neg_Fun_0005',
			input: 'oyaagee bara kilo kiyadha?',
			expected: 'ඔයාගේ බර kilo කියද?',
		},

		{
			id: 'Neg_Fun_0006',
			input:
				'mata nam aasa hithuna aaye London gihin BigBen oraloosuva balanna.',
			expected: 'මට නම් ආස හිතුන ආයෙ London ගිහින් BigBen ඔරලෝසුව බලන්න.',
		},

		{
			id: 'Neg_Fun_0007',
			input:
				'minissunta oyaage otp dhenna epaa mokadha evaayin minissunta hora karanna puluvan katavath dhenna hithannavath epa haridha. minissu hari narakai melooke inna .minissu napuruyi.thaniyen jiivath venna.',
			expected:
				'මිනිස්සුන්ට ඔයාගෙ otp දෙන්න එපා මොකද එවායින් මිනිස්සුන්ට හොර කරන්න පුලුවන් කටවත් දෙන්න හිතන්නවත් එප හරිද. මිනිස්සු හරි නරකෛ මෙලෝකෙ ඉන්න .මිනිස්සු නපුරුයි.තනියෙන් ජීවත් වෙන්න. ',
		},

		{
			id: 'Neg_Fun_0008',
			input: 'meeke gaana kiyadha ? 1500dha? usd dha nathnam rupees dha?',
			expected: 'මේකෙ ගාන කියද ? 1500ද? USD ද නත්නම් rupees ද?',
		},

		{
			id: 'Neg_Fun_0009',
			input: 'oyaa gaava gucci bag ekak thibba nee.',
			expected: 'ඔයා ගාව gucci bag එකක් තිබ්බ නේ.',
		},

		{
			id: 'Neg_Fun_0010',
			input:
				'mama adha gedhara inne nisaa oyaata kiyanna hithuvaa meeka hari loku vistharayak kiyala mokadha iiye raathrii gamuko.velaa vedhi api katha karapu dheval hoDHA vidhihata theerum ganna baeri una nisa oyaa hoDHA vidihata ahala balala therenne nathnam mata aaye aaye explain karanna puluvan nam hari hoDHAayi kiyala hithenava mokadha api dhennama samahara velaavata ekama dheyak gana hithanne hari venas vidhihakata kiyala mata hithenavaa.api gihilla Italy valin sunglass gamuko.',
			expected:
				'මම අද ගෙදර ඉන්නේ නිසා ඔයාට කියන්න හිතුවා මේක හරි ලොකු විස්තරයක් කියල මොකද ඊයෙ රාත්‍රී ගමුකො.වෙලා වෙදි අපි කත කරපු දෙවල් හොඳ විදිහට තේරුම් ගන්න බැරි උන නිස ඔයා හොඳ විඩිහට අහල බලල තෙරෙන්නෙ නත්නම් මට ආයෙ ආයෙ explain කරන්න පුලුවන් නම් හරි හොඳායි කියල හිතෙනව මොකද අපි දෙන්නම සමහර වෙලාවට එකම දෙයක් ගන හිතන්නෙ හරි වෙනස් විදිහකට කියල මට හිතෙනවා.අපි ගිහිල්ල Italy වලින් Sunglass ගමුකො.',
		},
	],
};
