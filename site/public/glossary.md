# Dynalite glossary

> Short definitions of DyNet, DALI, presets, areas, channels, the job file and System Builder for Signify Dynalite projects.

## DyNet

Dynalite's own control protocol. It links keypads, sensors, load controllers and gateways. It is separate from the DALI line on a load controller.

## DALI

Digital Addressable Lighting Interface. The bus many LED drivers use. One line has at most 64 control-gear addresses. Each driver stores up to 16 scenes.

## Preset

A stored level for each channel in a Dynalite area, recalled together. Often called a scene. A channel can be left out so that light does not change.

## Area and channel

Dynalite's map of the building. An area is a room or a zone that recalls presets together. A channel is one controlled output inside that area, often one DALI driver or one group.

## Job file

The System Builder project for a Dynalite spur. It holds names, structure and logic that a read-back of the devices does not fully replace. The building owner should keep it.

## System Builder

Signify's Windows program for commissioning Dynalite. The project saved from it is the job file.

Contact: info@linespotting.com
Updated: 2026-12-09
Canonical: https://dynalite.linespotting.com/glossary/
