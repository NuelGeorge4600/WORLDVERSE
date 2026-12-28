export const continentAdditionalContent = {
  africa: {
    religion: {
      title: "Religion and Belief Systems",
      description:
        "Africa has diverse religious traditions shaped by indigenous belief systems, historical movements, migration and cultural exchange. Christianity and Islam are widely practised across different parts of the continent, alongside traditional African religions and other faith communities. Religious identities and practices vary considerably between countries and communities.",
      topics: [
        "Christianity and its diverse denominations",
        "Islam and its regional traditions",
        "Traditional African religions and ancestral practices",
        "Indigenous spirituality, sacred places and cultural ceremonies",
        "Religious coexistence, interfaith relations and freedom of belief"
      ]
    },
    government: {
      title: "Government and Political Systems",
      description:
        "African countries have different political and constitutional systems. These include presidential and parliamentary republics, constitutional monarchies and other forms of government. The African Union and regional organisations support cooperation on peace, governance, trade and continental development.",
      topics: [
        "Presidential and parliamentary systems",
        "Constitutional structures and national institutions",
        "Elections, political parties and civic participation",
        "Traditional leadership and local governance",
        "The African Union and regional organisations",
        "Public administration, accountability and rule of law"
      ]
    }
  },

  asia: {
    religion: {
      title: "Religion and Belief Systems",
      description:
        "Asia is home to several major world religions and philosophical traditions, including Hinduism, Buddhism, Islam, Christianity, Judaism, Sikhism, Jainism, Shinto and various indigenous belief systems. Their histories, practices and influence differ widely across Asian societies.",
      topics: [
        "Hinduism and its historical traditions",
        "Buddhism and its different schools",
        "Islam and Christianity across Asian regions",
        "Judaism, Sikhism and Jainism",
        "Shinto, Confucian traditions and other philosophies",
        "Indigenous beliefs, religious diversity and freedom of belief"
      ]
    },
    government: {
      title: "Government and Political Systems",
      description:
        "Asia contains a wide range of political systems, from constitutional monarchies and parliamentary democracies to presidential republics and one-party states. Regional institutions and international partnerships also influence diplomacy, security and economic cooperation.",
      topics: [
        "Constitutional monarchies and republics",
        "Parliamentary and presidential systems",
        "Federal and unitary government structures",
        "One-party and other political systems",
        "Regional cooperation and international relations",
        "Public administration, citizenship and political participation"
      ]
    }
  },

  europe: {
    religion: {
      title: "Religion and Belief Systems",
      description:
        "Europe's religious history includes Christianity in its Catholic, Protestant and Orthodox traditions, as well as Judaism, Islam and other faith communities. Secularism and non-religious identities are also significant in many European societies. Religious influence and practice differ between countries.",
      topics: [
        "Roman Catholic, Protestant and Eastern Orthodox traditions",
        "Jewish history and communities",
        "Islam and Europe's Muslim communities",
        "Other religious and spiritual communities",
        "Secularism and freedom of religion",
        "Religious heritage, architecture and historical influence"
      ]
    },
    government: {
      title: "Government and Political Systems",
      description:
        "European countries operate under different constitutional arrangements, including parliamentary and presidential republics, constitutional monarchies and federal systems. European cooperation also takes place through institutions such as the European Union and the Council of Europe, whose memberships and responsibilities are distinct.",
      topics: [
        "Parliamentary and presidential republics",
        "Constitutional monarchies",
        "Federal and unitary systems",
        "Constitutions, legislatures and judicial institutions",
        "The European Union and regional cooperation",
        "Elections, human rights and democratic governance"
      ]
    }
  },

  americas: {
    religion: {
      title: "Religion and Belief Systems",
      description:
        "The Americas reflect Indigenous spiritual traditions, Christianity, African-influenced religions, Judaism, Islam and many other faith communities. Religious life has been shaped by Indigenous histories, colonisation, migration and cultural exchange. The balance between religious traditions varies across North America, Latin America and the Caribbean.",
      topics: [
        "Catholic and Protestant Christian traditions",
        "Indigenous spiritual traditions and sacred practices",
        "African-influenced religions and cultural traditions",
        "Judaism, Islam and other faith communities",
        "Secularism and religious freedom",
        "Religion, identity and cultural heritage"
      ]
    },
    government: {
      title: "Government and Political Systems",
      description:
        "The Americas include presidential and parliamentary republics, constitutional monarchies and federal and unitary systems. Political institutions and governance arrangements vary across North America, Central America, South America and the Caribbean. Regional organisations support cooperation on diplomacy, trade and development.",
      topics: [
        "Presidential and parliamentary systems",
        "Federal and unitary government structures",
        "Constitutional monarchies in the Caribbean",
        "Indigenous governance and political representation",
        "Regional cooperation and international organisations",
        "Elections, civil rights and public institutions"
      ]
    }
  },

  oceania: {
    religion: {
      title: "Religion and Belief Systems",
      description:
        "Oceania has diverse religious and spiritual traditions. Christianity is widely practised in many Pacific Island countries, while Indigenous Australian, Māori and other Pacific communities maintain distinct spiritual traditions and relationships with land, ancestors and the natural environment. Religious identities vary across the region.",
      topics: [
        "Christianity and Pacific Island church traditions",
        "Aboriginal and Torres Strait Islander spiritual traditions",
        "Māori beliefs and cultural practices",
        "Melanesian, Micronesian and Polynesian spiritual traditions",
        "Other faith communities and religious diversity",
        "Sacred places, ancestral heritage and freedom of belief"
      ]
    },
    government: {
      title: "Government and Political Systems",
      description:
        "Oceania includes independent republics, constitutional monarchies, parliamentary democracies and countries with different relationships to other states. Traditional leadership and customary governance remain important in many communities. Regional cooperation addresses shared issues such as climate change, ocean protection and development.",
      topics: [
        "Parliamentary democracies and constitutional monarchies",
        "Republics and national constitutional systems",
        "Traditional leadership and customary governance",
        "Indigenous representation and local decision-making",
        "Pacific regional cooperation and diplomacy",
        "Climate policy, ocean governance and development"
      ]
    }
  }
};

export const getContinentAdditionalContent = (continentId) => {
  return continentAdditionalContent[
    String(continentId || "").toLowerCase()
  ] || null;
};
