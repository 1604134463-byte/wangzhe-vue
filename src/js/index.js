const { createApp } = Vue;
const app = createApp({
  data() {
    return {
      heroList: [],
      query: {
        key: 'dingwei',
        value: 0
      },
      checked: 0,
      keyword: '',
      typeList: {
        zonghe: [
          { name: '本周免费', value: 10 },
          { name: '新手推荐', value: 11 },
        ],
        dingwei: [
          { name: '全部', value: 0 },
          { name: '坦克', value: 3 },
          { name: '战士', value: 1 },
          { name: '法师', value: 2 },
          { name: '刺客', value: 4 },
          { name: '射手', value: 5 },
          { name: '辅助', value: 6 },
        ],
      }
    }
  },

  computed: {
    filterHeros() {
      const { key, value } = this.query
      if (!this.heroList.length) return []

      if (this.keyword) {
        let res = this.heroList.filter(item => item.cname.includes(this.keyword))
        res = _.cloneDeep(res)
        const escaped = this.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        const regex = new RegExp(`(${escaped})`, 'g')
        return res.map(item => {
          item.cname = item.cname.replace(regex, `<span style="color:red;">$1</span>`)
          return item
        })
      } else if (key === 'zonghe') {
        return this.heroList.filter(item => item.pay_type == value)
      } else if (key === 'dingwei') {
        if (value === 0) {
          return this.heroList
        } else {
          return this.heroList.filter(
            (item) => item.hero_type == value || item.hero_type2 == value
          )
        }
      }
      return this.heroList
    }
  },
  methods: {
    heroDetail(value) {
      return `https://pvp.qq.com/web201605/herodetail/${value}.shtml`
    },
    heroImage(value) {
      return `https://game.gtimg.cn/images/yxzj/img201606/heroimg/${value}/${value}.jpg`
    },
    async getHeroList() {
      try {
        const res = await axios.get('http://project.x-zd.net:3001/apis/herolist')
        console.log('接口返回数据：', res)
        // 修正：兜底处理，避免res.data.data为undefined导致heroList报错
        this.heroList = res.data.data || []
      } catch (err) {
        console.error('获取英雄数据失败：', err)
        alert('数据加载失败，请检查网络或接口！')
      }
    },
    changeType(key, value) {
      this.query.key = key
      this.query.value = value
      this.checked = value
      this.keyword = ''
    },
    changeKeyword(e) {
      this.keyword = e.target.value
      this.checked = 0
      this.query.value = 0
    },
  },
  mounted() {
    this.getHeroList()
  }
})
app.mount('#app')
