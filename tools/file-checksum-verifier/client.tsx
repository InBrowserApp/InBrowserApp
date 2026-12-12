import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { FileCheck, Folder } from "@workspace/ui/icons"
import SingleFile, { type ChecksumMessages } from "./single-file"
import { Batch } from "./batch"

export type { ChecksumMessages }
export type Props = { lang: string; messages: ChecksumMessages }

export default function ChecksumVerifier(props: Props) {
  const { messages: m } = props
  const tab =
    "h-auto min-h-10 min-w-0 px-3 py-2 wrap-anywhere whitespace-normal sm:min-h-8"
  return (
    <Tabs defaultValue="single" className="min-w-0 gap-4">
      <TabsList className="grid w-full grid-cols-2 items-stretch group-data-[orientation=horizontal]/tabs:h-auto sm:w-fit sm:min-w-72">
        <TabsTrigger value="single" className={tab}>
          <FileCheck aria-hidden="true" />
          {m.single}
        </TabsTrigger>
        <TabsTrigger value="batch" className={tab}>
          <Folder aria-hidden="true" />
          {m.batch}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        forceMount
        className="data-[state=inactive]:hidden"
        value="single"
      >
        <SingleFile {...props} />
      </TabsContent>
      <TabsContent
        forceMount
        className="data-[state=inactive]:hidden"
        value="batch"
      >
        <Batch {...props} />
      </TabsContent>
    </Tabs>
  )
}
