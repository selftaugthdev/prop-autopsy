interface Props {
  firmName: string
  commission?: string
  hasAffiliate: boolean
}

export default function AffiliateDisclosure({ firmName, commission, hasAffiliate }: Props) {
  return (
    <div className="rounded-lg border border-neutral-700 bg-neutral-900/50 p-4 text-xs text-neutral-400">
      <span className="font-semibold text-neutral-300">Affiliate disclosure — </span>
      {hasAffiliate ? (
        <>
          PropAutopsy has an affiliate relationship with {firmName}
          {commission ? ` (${commission} commission)` : ''}. Some links on this page are affiliate
          links — if you purchase through them, PropAutopsy receives a commission at no extra cost to
          you. This relationship does not influence the review score or editorial content above.
          Reviews are written from real trading experience.
        </>
      ) : (
        <>
          PropAutopsy does not currently have an affiliate relationship with {firmName}. This review
          is written without any commercial arrangement.
        </>
      )}
    </div>
  )
}
