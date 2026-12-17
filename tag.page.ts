export const layout = "tag.vto"

export default function* tagsPages({ search, paginate }: Lume.Data) {
    for (const tag of search.values("tags", "type=post")) {
        if (tag === '') {
            continue
        }

        const posts = search.pages(`type=post ${tag}`, 'date=desc')
        const options = {
            size: 50,
            url: (page: number) => page === 1 ?  `/tag/${tag}/` : `/tag/${tag}/${page}/`
        }

        for (const page of paginate(posts, options)) {
            yield {
                ...page,
                tag,
                lcars_theme: tag === 'fiction' ? 'tngancillary' : 'padd',
            }
        }
    }
}
