---
title: "The “where is my sample?” problem is not a lab problem"
canonical_url: https://www.scispot.com/blog/the-where-is-my-sample-problem-is-not-a-lab-problem
page_type: "blog"
description: "Scispot unifies orders, shipments, accessioning, workflows, and files into one timeline. Labs stop “status theater,” link three critical IDs, and deliver proactive updates plus control-tower visibility."
last_fetched: 2026-12-08
content_hash: sha256:559bf2c4f26545a4a8db40f485d03e999ede81cc5f20fbebcded3aaacfa3415a
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/the-where-is-my-sample-problem-is-not-a-lab-problem, published by Scispot. The web page is the source of truth.

# The “where is my sample?” problem is not a lab problem

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

November 1, 2026

4 min

It is a trust problem. And Scispot fixes it.

If you run a diagnostic lab that serves clinics, you know this moment. A customer calls and asks a simple question. “Where is my sample?” Everyone on your team wants to help. But the truth is spread out. Part of it sits in ordering. Part sits with the carrier. Part sits in accessioning. Part sits inside the lab workflow. You end up doing what I call “status theater.” You open three systems. You check a tracking page. You Slack someone in the lab. You give the best answer you can. Then the next call comes in. This is not because your team is slow. It is because your workflow has no single story to tell.

What makes this problem sneaky is that it looks like a support issue. It looks like a portal issue. It looks like “we just need a dashboard.” But the real issue is deeper. In most diagnostic workflows, there are three IDs that matter, and they do not always get linked cleanly. There is the label on the tube. There is the label on the package. And there is the requisition or order identifier. When those three do not line up early, you get a dead zone. You get the “black box” in the middle where everyone is guessing. That is where exceptions hide. That is where turnaround time stretches. That is where customers lose confidence.

Now picture the “after” state. Not a fantasy state. A practical one. A clinic places an order. A shipment is created. Pickup happens. The lab sees what is coming before it arrives. The moment the package is received, the system confirms what is in the box.

The sample moves through internal steps with clear timestamps. Results are released. And at every milestone, the customer gets a simple update without needing to call. Internally, ops leaders can see what is stuck, where it is stuck, and why. It feels like package tracking. But for diagnostics. One timeline. One truth. Two views. A clean customer view. And a deeper internal view.

This is exactly the kind of workflow Scispot is built for. Scispot is not “just a LIMS.” It is a lab toolkit that brings together the pieces that normally get bought and built separately. You can treat it like a modern combo of LIMS plus integrations plus analytics, with a data layer that can act like an SDMS or datalake for lab files and structured metadata. That matters because tracking is not one system’s job. Tracking is what happens when your order flow, shipping events, [accessioning](https://www.scispot.com/blog/the-importance-of-sample-accessioning-in-improving-lab-efficiency) scans, lab steps, and result reporting all line up in one model.

Here is what that looks like in the real world. In this case study, the lab was large. The volume was high. Orders came in through more than one route. Some came through customer systems. Some came through a lab portal or app. Some still arrived with paper in the bag. Shipping was handled by a mix of carriers and couriers. Inside the lab, different teams owned different steps. None of that is unusual. What was painful was the space between those steps. Customers did not have clear status updates. Internal teams did not have a true “control tower.” And when something went wrong, it took too long to find the truth. The lab asked for two things on paper: a LIMS and an SDMS-style data lake. In practice, they were asking for end‑to‑end order and sample tracking, plus proactive “where is my sample” updates, plus an internal dashboard that could finally answer questions without heroics.

The first thing we did with Scispot was make the workflow “linkable.” That sounds small. It is huge. We designed the core objects the lab actually lives by: order, shipment, package, sample, test request, result, and file artifacts. Then we made sure the three key identifiers could be tied together reliably. Tube label, package label, requisition ID. Once that link exists, everything else becomes simpler. Carrier events stop being “floating facts.” They become part of the sample story. Accessioning stops being a manual detective job. It becomes a fast confirm step. Internal lab tracking stops being a set of disconnected statuses. It becomes a continuous chain of custody.

The second thing we built was the timeline itself. Customers do not need to see your internal bench steps. They need milestones they can trust. So the customer view is intentionally simple. Picked up. In transit. Received at the lab. In testing. Results ready. Report delivered. That is enough to stop most “where is it” calls. Internally, the same timeline has more detail. It includes exceptions. It includes holds. It includes queues. It includes aging. It includes SLA risk. That is where the ops value comes from. Because the goal is not just to inform customers. The goal is to run a tighter operation. If you cannot measure it, you cannot improve it. A real control tower makes “operational excellence” more than a slogan.

The third thing we added was proactive notifications. This is where the customer experience flips. Instead of customers pulling updates out of you, the system pushes the right updates at the right time. Pickup confirmed. Received. Delay detected. Results posted. In a well-designed system, you also get smarter alerts. For example, if a shipment is late based on expected transit time, you notify the clinic before they call. If a package arrives but the contents do not match the order, you route that exception fast so it does not sit. Notifications are not “nice to have” in diagnostics. They are the difference between a workflow that feels modern and one that feels opaque.

The fourth piece was the data foundation. Labs do not just move samples. Labs create data. Files, images, instrument outputs, QC artifacts, PDFs, structured result tables. If those live in scattered folders, you lose time. You also lose the ability to learn from your own operation. Scispot gives you a way to keep workflow metadata and lab artifacts connected, so you can answer questions like “what tests are backing up,” “where do we lose time,” and “which lanes create the most exceptions.” It also sets you up for the next stage, which is automation and ML readiness. You cannot do smart automation on messy data. You need a clean spine first.

One subtle requirement in this kind of project is speed at intake. Accessioning is sacred. If you slow it down, people will revolt. That is why the Scispot approach focuses on reducing “thinking time,” not adding clicks. The goal is fewer manual decisions. More scan-and-confirm. More “this matches” and “this does not match” with clear routing. In practice, visibility sometimes requires small process changes upstream, like better labeling or clearer order creation at the clinic. That is real. The key is to make those changes minimal and worth it. You cannot push a heavy burden onto clinics and expect compliance. Scispot helps here because you can design the workflow around what is realistic, not what looks clean on a whiteboard.

At this point you might ask, “Why not just buy a traditional LIMS and be done?” That is a fair question. A traditional LIMS can be great for core lab execution. It often has deep features. It can be strong for compliance-heavy environments. The downside is that it often stops at the lab door. Shipping events live outside. Customer-facing tracking becomes a bolt-on. Integrations become long projects. Small workflow changes can take months. You end up with a system that runs the lab, but does not run the full customer journey.

You might also ask, “Why not stitch together point tools?” That can work at first. It can be fast. You can pick the best tool for each task. The downside is the same problem you started with. Fragmentation. When status lives in five places, you do not have tracking. You have a scavenger hunt. Every new integration adds failure points. Every dashboard becomes a custom data plumbing job. You can absolutely do it. You will also pay for it forever.

And then there is the third path. Build it yourself. That is tempting for large orgs. It gives full control. It can match your process perfectly. The downside is cost, time, and long-term ownership. You do not just build software once. You maintain it. You secure it. You update it. You staff it. You keep it aligned as operations change. If your core business is diagnostics, you do not want your core bottleneck to be software delivery.

This is why Scispot lands so well for labs that care about both internal ops and customer experience. It gives you a unified platform that can be tailored without turning every change into a coding project. It gives you a clean data model that can connect the “three IDs problem” so tracking becomes real. It gives you a way to ship a customer timeline and an internal control tower off the same truth. And it gives you the data backbone that makes automation and analytics possible later, instead of forever “coming soon.”

If you are reading this and thinking, “Yes, this is us,” here is the honest litmus test. If customers ask you for status updates more than they should, you are paying a hidden tax. If your team has to open multiple tools to answer simple tracking questions, you are paying that tax again. If you cannot see bottlenecks until you miss SLAs, you are paying it a third time. Scispot is how you stop paying it. You replace guesswork with a timeline. You replace chasing with proactive updates. You replace tribal knowledge with visibility. And you give customers the modern experience they already expect everywhere else.

If you want your lab to feel like a trusted logistics operation, not a black box, you need more than a LIMS. You need Scispot.

## Calls to action

- [Claim workflow audit](https://www.scispot.com/demo-request)
