const Topic = require('../models/topics.js')

class TopicsCtl {
    async find(ctx) {
        const { pre_page = 10 } = ctx.query
        const page = Math.max(ctx.query.page * 1, 1) - 1
        const prePage = Math.max(pre_page * 1, 1)
        ctx.body = await Topic.find({
            name: new RegExp(ctx.query.q)
        }).limit(prePage).skip(page * prePage)
    }
    async findById(ctx) {
        const { fields = '' } = ctx.query
        const selectFields = fields.split(';').filter(f => f).map( f => ' +' + f).join()
        const topic = await Topic.findById(ctx.params.id).select(selectFields)
        ctx.body = topic
    }
    async create(ctx) {
        ctx.verifyParams({
            name: { type: 'string', required: true },
            avatra_url: { type: 'string', required: false },
            introducation: { type: 'string', required: false }
        })
        const topic = await new Topic(ctx.request.body).save()
        ctx.body = topic
    }

    async update(ctx) {
        console.log('update topics', ctx.request.body)
        ctx.verifyParams({
            name: { type: 'string', required: false },
            avatra_url: { type: 'string', required: false },
            introduction: { type: 'string', required: false },
        })
        const topic = await Topic.findByIdAndUpdate(ctx.params.id, ctx.request.body)
        ctx.body = topic
    }
}

module.exports = new TopicsCtl()